
const isAuthenticated = () => {

  return localStorage.getItem('isLoggedIn') === 'true';
};

const login = (callback) => {

  localStorage.setItem('isLoggedIn', 'true');
  callback();
};

const logout = (callback) => {

  localStorage.removeItem('isLoggedIn');
  callback();
};

export { isAuthenticated, login, logout };