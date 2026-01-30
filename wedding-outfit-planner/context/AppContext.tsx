import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, WeddingEvent, Task, ChatMessage, TaskStatus } from '../types';
import { db, storage } from '../firebase';
import { 
  collection, onSnapshot, doc, getDoc, getDocs, writeBatch, setDoc, addDoc, updateDoc, deleteDoc, query, orderBy 
} from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { INITIAL_USERS, INITIAL_EVENTS, INITIAL_TASKS, INITIAL_MESSAGES } from '../constants';

// Helper function for seeding the database
const seedDatabase = async () => {
    try {
        console.log("Checking if database needs seeding...");
        const usersSnapshot = await getDocs(collection(db, "users"));
        if (usersSnapshot.empty) {
            console.log("Database is empty. Seeding...");
            const batch = writeBatch(db);

            INITIAL_USERS.forEach(user => {
                const userRef = doc(db, "users", user.id);
                batch.set(userRef, user);
            });

            INITIAL_EVENTS.forEach(event => {
                const eventRef = doc(db, "events", event.id);
                batch.set(eventRef, event);
            });

            INITIAL_TASKS.forEach(task => {
                const taskRef = doc(collection(db, "tasks"));
                batch.set(taskRef, task);
            });
            
            INITIAL_MESSAGES.forEach(message => {
                const messageRef = doc(collection(db, "messages"));
                batch.set(messageRef, message);
            });

            await batch.commit();
            console.log("Database seeded successfully.");
        } else {
            console.log("Database already contains data.");
        }
    } catch (error) {
        console.error("Error seeding database:", error);
        alert("Could not connect to the database. Please make sure you have set up your firebaseConfig.ts file correctly.");
    }
};

interface AppContextType {
  currentUser: User | null;
  users: User[];
  events: WeddingEvent[];
  tasks: Task[];
  messages: ChatMessage[];
  login: (userId: string, pass: string) => Promise<boolean>;
  logout: () => void;
  addUser: (user: Pick<User, 'id' | 'name' | 'profilePic'>) => Promise<void>;
  removeUser: (userId: string) => Promise<void>;
  updateUserProfile: (userId: string, newProfilePicBase64: string) => Promise<void>;
  resetUserPassword: (userId: string, newPassword: string) => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  completeTask: (taskId: string, imagesBase64: string[]) => Promise<void>;
  addOutfit: (eventId: string, role: 'bride' | 'groom', urlBase64: string) => Promise<void>;
  sendMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [events, setEvents] = useState<WeddingEvent[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    
    useEffect(() => {
        seedDatabase(); // Check and seed database on initial load

        const unsubUsers = onSnapshot(collection(db, "users"), (snapshot) => {
            setUsers(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as User)));
        });

        const unsubEvents = onSnapshot(collection(db, "events"), (snapshot) => {
            setEvents(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as WeddingEvent)));
        });
        
        const tasksQuery = query(collection(db, "tasks"), orderBy("createdAt", "desc"));
        const unsubTasks = onSnapshot(tasksQuery, (snapshot) => {
            setTasks(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Task)));
        });

        const messagesQuery = query(collection(db, "messages"), orderBy("timestamp", "asc"));
        const unsubMessages = onSnapshot(messagesQuery, (snapshot) => {
            setMessages(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as ChatMessage)));
        });

        return () => {
            unsubUsers();
            unsubEvents();
            unsubTasks();
            unsubMessages();
        };
    }, []);

    const login = async (userId: string, pass: string): Promise<boolean> => {
        try {
            const userDocRef = doc(db, "users", userId);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().password === pass) {
                setCurrentUser({ id: userDoc.id, ...userDoc.data() } as User);
                return true;
            }
            return false;
        } catch(e) {
            console.error(e);
            return false;
        }
    };

    const logout = () => setCurrentUser(null);

    const addUser = async (user: Pick<User, 'id' | 'name' | 'profilePic'>) => {
        const userDocRef = doc(db, "users", user.id);
        const userDoc = await getDoc(userDocRef);
        if(userDoc.exists()){
            alert('User ID already exists!');
            return;
        }
        const newUser: User = { ...user, isAdmin: false, password: 'password123' };
        await setDoc(userDocRef, newUser);
    };

    const removeUser = async (userId: string) => {
        await deleteDoc(doc(db, "users", userId));
    };

    const updateUserProfile = async (userId: string, newProfilePicBase64: string) => {
        const storageRef = ref(storage, `profile_pics/${userId}_${Date.now()}`);
        const snapshot = await uploadString(storageRef, newProfilePicBase64, 'data_url');
        const downloadURL = await getDownloadURL(snapshot.ref);
        await updateDoc(doc(db, "users", userId), { profilePic: downloadURL });
    };

    const resetUserPassword = async (userId: string, newPassword: string) => {
        await updateDoc(doc(db, "users", userId), { password: newPassword });
    };

    const addTask = async (task: Omit<Task, 'id'>) => {
        await addDoc(collection(db, "tasks"), task);
    };
    
    const completeTask = async (taskId: string, imagesBase64: string[]) => {
        const imageURLs = await Promise.all(
            imagesBase64.map(async (base64) => {
                const storageRef = ref(storage, `task_proofs/${taskId}_${Date.now()}`);
                const snapshot = await uploadString(storageRef, base64, 'data_url');
                return getDownloadURL(snapshot.ref);
            })
        );
        await updateDoc(doc(db, "tasks", taskId), { 
            status: TaskStatus.COMPLETED,
            completionImages: imageURLs
        });
    };

    const addOutfit = async (eventId: string, role: 'bride' | 'groom', urlBase64: string) => {
        const storageRef = ref(storage, `outfits/${eventId}_${role}_${Date.now()}`);
        const snapshot = await uploadString(storageRef, urlBase64, 'data_url');
        const downloadURL = await getDownloadURL(snapshot.ref);

        const eventDocRef = doc(db, "events", eventId);
        const eventDoc = await getDoc(eventDocRef);
        if (eventDoc.exists()) {
            const eventData = eventDoc.data() as WeddingEvent;
            const newOutfit = { id: Date.now().toString(), url: downloadURL, uploadedBy: currentUser!.id };
            if (role === 'bride') {
                await updateDoc(eventDocRef, { brideOutfits: [...eventData.brideOutfits, newOutfit] });
            } else {
                await updateDoc(eventDocRef, { groomOutfits: [...eventData.groomOutfits, newOutfit] });
            }
        }
    };
    
    const sendMessage = async (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
        let finalMessage: Omit<ChatMessage, 'id'> = { ...message, timestamp: Date.now() };

        if (message.image) { // image is base64
             const storageRef = ref(storage, `chat_images/${currentUser!.id}_${Date.now()}`);
             const snapshot = await uploadString(storageRef, message.image, 'data_url');
             const downloadURL = await getDownloadURL(snapshot.ref);
             finalMessage.image = downloadURL;
        }

        await addDoc(collection(db, "messages"), finalMessage);
    };

    const value = { 
        currentUser, users, events, tasks, messages,
        login, logout, addUser, removeUser, updateUserProfile, resetUserPassword,
        addTask, completeTask, addOutfit, sendMessage
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};