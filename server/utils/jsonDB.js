const fs = require('fs').promises;
const path = require('path');

// Пути к JSON файлам
const DATA_DIR = path.join(__dirname, '../../data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const ADMINS_FILE = path.join(DATA_DIR, 'admins.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Утилита для чтения JSON файла
const readJSON = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Если файл не существует, возвращаем пустой массив
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

// Утилита для записи в JSON файл
const writeJSON = async (filePath, data) => {
  try {
    // Создаем директорию если не существует
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing JSON:', error);
    throw error;
  }
};

// Генератор ID (простая версия)
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// API для работы с продуктами
const productsDB = {
  // Получить все продукты
  find: async (query = {}) => {
    const products = await readJSON(PRODUCTS_FILE);
    let filtered = [...products];

    // Фильтрация по категории
    if (query.category) {
      filtered = filtered.filter(p => p.category === query.category);
    }

    // Фильтрация по бренду
    if (query.brand) {
      filtered = filtered.filter(p => p.brand === query.brand);
    }

    // Фильтрация featured
    if (query.featured !== undefined) {
      filtered = filtered.filter(p => p.featured === query.featured);
    }

    // Фильтрация по цене
    if (query.minPrice) {
      filtered = filtered.filter(p => p.price >= query.minPrice);
    }
    if (query.maxPrice) {
      filtered = filtered.filter(p => p.price <= query.maxPrice);
    }

    // Поиск
    if (query.search) {
      const searchLower = query.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.brand.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  },

  // Найти один продукт по ID
  findById: async (id) => {
    const products = await readJSON(PRODUCTS_FILE);
    return products.find(p => p._id === id);
  },

  // Создать продукт
  create: async (productData) => {
    const products = await readJSON(PRODUCTS_FILE);
    const newProduct = {
      _id: generateId(),
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    products.push(newProduct);
    await writeJSON(PRODUCTS_FILE, products);
    return newProduct;
  },

  // Обновить продукт
  update: async (id, updateData) => {
    const products = await readJSON(PRODUCTS_FILE);
    const index = products.findIndex(p => p._id === id);
    
    if (index === -1) {
      return null;
    }

    products[index] = {
      ...products[index],
      ...updateData,
      _id: id, // Сохраняем оригинальный ID
      updatedAt: new Date().toISOString()
    };

    await writeJSON(PRODUCTS_FILE, products);
    return products[index];
  },

  // Удалить продукт
  delete: async (id) => {
    const products = await readJSON(PRODUCTS_FILE);
    const filtered = products.filter(p => p._id !== id);
    
    if (filtered.length === products.length) {
      return null; // Продукт не найден
    }

    await writeJSON(PRODUCTS_FILE, filtered);
    return { _id: id };
  },

  // Получить категории
  getCategories: async () => {
    const products = await readJSON(PRODUCTS_FILE);
    const categories = [...new Set(products.map(p => p.category))];
    return categories;
  }
};

// API для работы с заказами
const ordersDB = {
  // Получить все заказы
  find: async (query = {}) => {
    const orders = await readJSON(ORDERS_FILE);
    let filtered = [...orders];

    // Фильтрация по статусу
    if (query.status) {
      filtered = filtered.filter(o => o.status === query.status);
    }

    // Фильтрация по userId
    if (query.userId) {
      filtered = filtered.filter(o => o.userId === query.userId);
    }

    // Сортировка по дате (новые первыми)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return filtered;
  },

  // Найти заказ по ID
  findById: async (id) => {
    const orders = await readJSON(ORDERS_FILE);
    return orders.find(o => o._id === id);
  },

  // Найти заказы пользователя
  findByUserId: async (userId) => {
    const orders = await readJSON(ORDERS_FILE);
    const userOrders = orders.filter(o => o.userId === userId);
    // Сортировка по дате (новые первыми)
    userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return userOrders;
  },

  // Создать заказ
  create: async (orderData) => {
    const orders = await readJSON(ORDERS_FILE);
    const newOrder = {
      _id: generateId(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    orders.push(newOrder);
    await writeJSON(ORDERS_FILE, orders);
    return newOrder;
  },

  // Обновить статус заказа
  updateStatus: async (id, status) => {
    const orders = await readJSON(ORDERS_FILE);
    const index = orders.findIndex(o => o._id === id);
    
    if (index === -1) {
      return null;
    }

    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();

    await writeJSON(ORDERS_FILE, orders);
    return orders[index];
  }
};

// API для работы с админами
const adminsDB = {
  // Найти админа по username
  findByUsername: async (username) => {
    const admins = await readJSON(ADMINS_FILE);
    return admins.find(a => a.username === username);
  },

  // Создать админа
  create: async (adminData) => {
    const admins = await readJSON(ADMINS_FILE);
    const newAdmin = {
      _id: generateId(),
      ...adminData,
      createdAt: new Date().toISOString()
    };
    admins.push(newAdmin);
    await writeJSON(ADMINS_FILE, admins);
    return newAdmin;
  },

  // Найти по ID
  findById: async (id) => {
    const admins = await readJSON(ADMINS_FILE);
    return admins.find(a => a._id === id);
  }
};

// API для работы с пользователями
const usersDB = {
  // Найти пользователя по email
  findByEmail: async (email) => {
    const users = await readJSON(USERS_FILE);
    return users.find(u => u.email === email);
  },

  // Найти пользователя по ID
  findById: async (id) => {
    const users = await readJSON(USERS_FILE);
    return users.find(u => u._id === id);
  },

  // Создать пользователя
  create: async (userData) => {
    const users = await readJSON(USERS_FILE);
    const newUser = {
      _id: generateId(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    await writeJSON(USERS_FILE, users);
    return newUser;
  },

  // Обновить пользователя
  update: async (id, updateData) => {
    const users = await readJSON(USERS_FILE);
    const index = users.findIndex(u => u._id === id);
    
    if (index === -1) {
      return null;
    }

    users[index] = {
      ...users[index],
      ...updateData,
      _id: id,
      updatedAt: new Date().toISOString()
    };

    await writeJSON(USERS_FILE, users);
    return users[index];
  }
};

module.exports = {
  productsDB,
  ordersDB,
  adminsDB,
  usersDB,
  generateId
};

