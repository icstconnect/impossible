// Mock Database for Users
// Persisted purely in LocalStorage for demonstration purposes.

export type UserRole = 'admin' | 'student';

export interface User {
  id: string;
  password?: string; // Omitting when sending back raw user obj
  role: UserRole;
  name?: string;
}

const USERS_KEY = 'eduportal_users';

// Initialize the Database
export function initDB() {
  const existingRecords = localStorage.getItem(USERS_KEY);
  if (!existingRecords) {
    // Seed default admin
    const defaultDB: User[] = [
      { id: 'admin', password: 'admin', role: 'admin', name: 'Super Admin' }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultDB));
  }
}

// Fetch all from DB
function getAllUsers(): User[] {
  initDB();
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

// Write to DB
function setUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Authentication
export async function authenticate(id: string, password: string): Promise<User | null> {
  const users = getAllUsers();
  const user = users.find(u => u.id === id && u.password === password);
  
  if (user) {
    // Strip password before returning
    const { password: _, ...secureUser } = user;
    return secureUser as User;
  }
  
  return null;
}

// Fetch students
export async function fetchStudents(): Promise<User[]> {
  const users = getAllUsers();
  // Strip passwords
  return users.filter(u => u.role === 'student').map(({ password, ...rest }) => rest);
}

// Create a student (Admin Only Action - authorization should happen in caller)
export async function createStudent(newId: string, newPassword: string): Promise<boolean> {
  const users = getAllUsers();
  if (users.find(u => u.id === newId)) {
    return false; // User already exists!
  }
  
  users.push({
    id: newId,
    password: newPassword,
    role: 'student',
    name: 'New Student' // Default generic
  });
  
  setUsers(users);
  return true;
}
