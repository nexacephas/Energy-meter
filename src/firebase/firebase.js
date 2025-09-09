import firebase from "firebase/compat/app";
import "firebase/compat/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDulSyTqydqL3n8WwY0KAqa9dgVSP3BQiE",
  authDomain: "iyanu-cfp-meter.firebaseapp.com",
  databaseURL: "https://iyanu-cfp-meter-default-rtdb.firebaseio.com",
  projectId: "iyanu-cfp-meter",
  storageBucket: "iyanu-cfp-meter.appspot.com",
  messagingSenderId: "349401483580",
  appId: "1:349401483580:web:bd66935087755c80e8f639"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const database = firebase.database();
