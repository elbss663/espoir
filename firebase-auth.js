// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCEnt9OFNO1pa0yiNY9E5n3OA_lh_uZEDI",
    authDomain: "espoir-d6cfe.firebaseapp.com",
    projectId: "espoir-d6cfe",
    storageBucket: "espoir-d6cfe.firebasestorage.app",
    messagingSenderId: "363577991428",
    appId: "1:363577991428:web:6ff1d8ffca919814a9b051",
    measurementId: "G-MV8BFDRRJF"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const googleProvider = new firebase.auth.GoogleAuthProvider();

// Google Sign In
function signInWithGoogle() {
    auth.signInWithPopup(googleProvider)
        .then((result) => {
            const user = result.user;
            handleFirebaseUser(user);
            alert(`مرحباً ${user.displayName}!`);

            // Close auth modal
            const authModal = document.getElementById('auth-modal');
            if (authModal) authModal.classList.remove('open');
        })
        .catch((error) => {
            console.error('Google Sign-In Error:', error);
            alert('خطأ في تسجيل الدخول بـ Google');
        });
}

// Handle Firebase User
function handleFirebaseUser(user) {
    if (user) {
        // Create/update user in our system
        const firebaseUser = {
            name: user.displayName || user.email.split('@')[0],
            email: user.email,
            photoURL: user.photoURL,
            uid: user.uid,
            orders: []
        };

        // Check if user exists in localStorage
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const existingIndex = users.findIndex(u => u.email === user.email);

        if (existingIndex > -1) {
            // Keep existing orders
            firebaseUser.orders = users[existingIndex].orders || [];
            users[existingIndex] = firebaseUser;
        } else {
            users.push(firebaseUser);
        }

        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(firebaseUser));

        // Update global state
        if (typeof currentUser !== 'undefined') {
            currentUser = firebaseUser;
        } else {
            window.currentUser = firebaseUser;
        }

        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }
    }
}

// Sign Out
function firebaseSignOut() {
    auth.signOut().then(() => {
        if (typeof currentUser !== 'undefined') {
            currentUser = null;
        } else {
            window.currentUser = null;
        }
        localStorage.removeItem('currentUser');

        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }

        const ordersModal = document.getElementById('orders-modal');
        if (ordersModal) ordersModal.classList.remove('open');
        document.body.classList.remove('modal-open');
    });
}

// Auth State Observer
auth.onAuthStateChanged((user) => {
    if (user) {
        handleFirebaseUser(user);
    } else {
        if (typeof currentUser !== 'undefined') {
            currentUser = null;
        } else {
            window.currentUser = null;
        }
        localStorage.removeItem('currentUser');

        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }
    }
});

// Register with Email/Password
function signUpWithEmail(email, password, name) {
    return auth.createUserWithEmailAndPassword(email, password)
        .then((result) => {
            return result.user.updateProfile({
                displayName: name
            }).then(() => {
                handleFirebaseUser(result.user);
                return result.user;
            });
        });
}

// Login with Email/Password
function signInWithEmail(email, password) {
    return auth.signInWithEmailAndPassword(email, password)
        .then((result) => {
            handleFirebaseUser(result.user);
            return result.user;
        });
}


