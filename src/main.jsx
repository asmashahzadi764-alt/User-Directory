import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import mahaImg from './assets/maha.jpg'
import irhaImg from './assets/irha.jpg'
import nehaImg from './assets/neha.jpg'
import ishaImg from './assets/isha.jpg'
import irumImg from './assets/irum.jpg'
import mahnoorImg from './assets/mahnoor.jpg'
import sanaImg from './assets/sana.jpg'
import zainabImg from './assets/zainab.jpg'
import areebaImg from './assets/areeba.jpg'
import hiraImg from './assets/hira.jpg'
import komalImg from './assets/komal.jpg'
import fizaImg from './assets/fiza.jpg'
import rimshaImg from './assets/rimsha.jpg'

const data = [
  {
    name: "Maha Akbar",
    email: "maha@gmail.com",
    phone: "0321-0000000",
    university: { name: "Women University Multan" },
    image: mahaImg
  },
  {
    name: "Irha Malik",
    email: "irha@gmail.com",
    phone: "0321-0000000",
    university: { name: "Women University Multan" },
    image: irhaImg
  },
  {
    name: "Neha Noor",
    email: "neha@gmail.com",
    phone: "0321-0000000",
    university: { name: "Women University Multan" },
    image: nehaImg
  },
  {
    name: "Isha Fatima",
    email: "isha@gmail.com",
    phone: "0321-0000000",
    university: { name: "Islamia University" },
    image: ishaImg
  },
  {
    name: "Irum Farooq",
    email: "irum@gmail.com",
    phone: "0321-0000000",
    university: { name: "BZU" },
    image: irumImg
  },
  {
    name: "Mahnoor Aslam",
    email: "mahnoor@gmail.com",
    phone: "0321-0000000",
    university: { name: "Bahauddin Zakariya University" },
    image: mahnoorImg
  },
  {
    name: "Sana Riaz",
    email: "sana@gmail.com",
    phone: "0321-0000000",
    university: { name: "Women University Multan" },
    image: sanaImg
  },
  {
    name: "Zainab Hussain",
    email: "zainab@gmail.com",
    phone: "0321-0000000",
    university: { name: "Islamia University" },
    image: zainabImg
  },
  {
    name: "Areeba Khan",
    email: "areeba@gmail.com",
    phone: "0321-0000000",
    university: { name: "COMSATS Multan" },
    image: areebaImg
  },
  {
    name: "Hira Yousaf",
    email: "hira@gmail.com",
    phone: "0321-0000000",
    university: { name: "Women University Multan" },
    image: hiraImg
  },
  {
    name: "Komal Bibi",
    email: "komal@gmail.com",
    phone: "0321-0000000",
    university: { name: "BZU" },
    image: komalImg
  },
  {
    name: "Fiza Ahmad",
    email: "fiza@gmail.com",
    phone: "0321-0000000",
    university: { name: "NFC IET Multan" },
    image: fizaImg
  },
  {
    name: "Rimsha Tariq",
    email: "rimsha@gmail.com",
    phone: "0321-0000000",
    university: { name: "Islamia University" },
    image: rimshaImg
  },
];

function Cards(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="avatar" />
      <h3>{props.name}</h3>
      <p>Email: {props.email}</p>
      <p>Phone: {props.phone}</p>
      <p>University: {props.university}</p>
      <button className="view-btn">
        View Profile
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <div>
    <div className="header">
      <h1>Users Directory</h1>
      <p>Browse and explore user Profiles</p>
    </div>
    <div className="cards-container">
      {data.map((user, index) => (
        <div className="card" key={index}>
          <img src={user.image} alt={user.name} className="avatar" />
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>University: {user.university.name}</p>
          <button className="view-btn">View Profile</button>
        </div>
      ))}
    </div>
  </div>
);