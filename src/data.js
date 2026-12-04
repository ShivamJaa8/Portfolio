// Project data. Replace images in /assets (keep the file names) or edit the paths below.
const PHOTO="assets/photo.webp";
const SHOTS={
 "Dravya RO User app": [
  "assets/screens/dravya-ro-user-app-1.webp",
  "assets/screens/dravya-ro-user-app-2.webp",
  "assets/screens/dravya-ro-user-app-3.webp"
 ],
 "Dravya RO Partner app": [
  "assets/screens/dravya-ro-partner-app-1.webp",
  "assets/screens/dravya-ro-partner-app-2.webp",
  "assets/screens/dravya-ro-partner-app-3.webp"
 ],
 "DAMS Alpha": [
  "assets/screens/dams-alpha-1.webp",
  "assets/screens/dams-alpha-2.webp",
  "assets/screens/dams-alpha-3.webp"
 ],
 "DAMS Partner": [
  "assets/screens/dams-partner-1.webp",
  "assets/screens/dams-partner-2.webp",
  "assets/screens/dams-partner-3.webp"
 ],
 "DAMS Nursing": [
  "assets/screens/dams-nursing-1.webp",
  "assets/screens/dams-nursing-2.webp",
  "assets/screens/dams-nursing-3.webp"
 ],
 "SMS: School Management System": [
  "assets/screens/sms-school-management-system-1.webp",
  "assets/screens/sms-school-management-system-2.webp",
  "assets/screens/sms-school-management-system-3.webp"
 ],
 "Fresh Hen": [
  "assets/screens/fresh-hen-1.webp",
  "assets/screens/fresh-hen-2.webp",
  "assets/screens/fresh-hen-3.webp",
  "assets/screens/fresh-hen-4.webp",
  "assets/screens/fresh-hen-5.webp",
  "assets/screens/fresh-hen-6.webp"
 ],
 "Gym app": [
  "assets/screens/gym-app-1.webp",
  "assets/screens/gym-app-2.webp",
  "assets/screens/gym-app-3.webp",
  "assets/screens/gym-app-4.webp",
  "assets/screens/gym-app-5.webp",
  "assets/screens/gym-app-6.webp"
 ],
 "Janta Sewa": [
  "assets/screens/janta-sewa-1.webp",
  "assets/screens/janta-sewa-2.webp",
  "assets/screens/janta-sewa-3.webp",
  "assets/screens/janta-sewa-4.webp"
 ]
};
const BANNERS={
 "Dravya RO User app": "assets/banners/dravya-ro-user-app.webp",
 "Dravya RO Partner app": "assets/banners/dravya-ro-partner-app.webp"
};

const PS="https://play.google.com/store/apps/details?id=";
const P=[
{n:"SMS: School Management System",t:["Flutter","Live"],s:"live",st:"SaaS product, web version live",c:"#5ad1ff",
 d:"An ERP for schools in one mobile app. The role chosen at login decides which interface opens.",
 b:["Parents and students: fees, attendance, timetable, homework, study material, notices, events, calendar and online exams","Teachers: mark attendance, manage students, track their own attendance, salary and leaves","Drivers and conductors: attendance, salary, leaves and live location sharing while picking up students, visible to students and admin"],
 tech:["Flutter","Dart","Riverpod Code Generation","Firebase"],links:[["Web app","https://munc.in"]]},
{n:"Dravya RO User app",t:["Flutter","Live"],s:"live",st:"Live on Google Play",c:"#52e0a1",
 d:"Customers book installation, repair and AMC services and shop for purifiers and parts. Built end to end by me, along with the partner app.",
 tech:["Flutter","Dart","GetX","Riverpod"],links:[["Play Store",PS+"in.roapp.mywaterpurifierapp"]]},
{n:"Dravya RO Partner app",t:["Flutter","Live"],s:"live",st:"Live on Google Play",c:"#7aa2ff",
 d:"Technicians manage their daily schedule, accept or reject jobs and track earnings. Managed by a separate admin app.",
 tech:["Flutter","Dart","GetX","Riverpod"],links:[["Play Store",PS+"com.dravyaro.dravya_ro_technician_app"]]},
{n:"Janta Sewa",t:["Flutter","Government"],s:"live",st:"Government project",c:"#ffb454",
 d:"User and admin apps for a government citizen-services project.",
 tech:["Flutter","Dart","GetX"],links:[]},
{n:"Fresh Hen",t:["Flutter"],s:"dev",st:"In development",c:"#ff7a8a",
 d:"Customers can buy premium raw chicken, goat meat and other prepared raw products online. Two apps: one for customers and one for admins.",
 b:["User app: browse and buy premium raw meat online","Admin app: create custom roles and assign permissions to each"],
 tech:["Flutter","Dart","Role-based access"],links:[]},
{n:"Gym app",t:["Flutter"],s:"dev",st:"In development",c:"#c58bff",
 d:"Find the best gyms nearby for a monthly plan, or explore gyms by hourly rate while travelling.",
 b:["Users: discover gyms and book by month or hour","Trainers: share correct-form videos, chat, and suggest diet and workout plans","Admins: review the gym’s users and trainers"],
 tech:["Flutter","Dart","BLoC","3 role interfaces"],links:[]},
{n:"DAMS Alpha",t:["Kotlin","Live"],s:"live",st:"Live on Play Store and App Store",c:"#5ad1ff",
 d:"Native Android app for a medical education platform with tests, QBank, videos, notes and AI-powered revision. Live on both stores.",
 tech:["Kotlin","XML","Retrofit","Android SDK"],links:[["Play Store",PS+"com.emedicoz.app"]]},
{n:"DAMS Partner",t:["React Native","Live"],s:"live",st:"Live on Play Store and App Store",c:"#52e0a1",
 d:"Cross-platform app for Android, iOS and web where partners and students register through multi-step forms, built with reusable components and API integration.",
 tech:["React Native","Redux","REST API"],links:[["Play Store",PS+"com.emedicozpartner"]]},
{n:"DAMS Nursing",t:["React Native","Live"],s:"live",st:"Live on Play Store",c:"#ffb454",
 d:"Learning app for nursing aspirants with video lectures, test series and daily quizzes, built with React Native.",
 tech:["React Native","Redux","REST API"],links:[["Play Store",PS+"com.damsnursing.app"]]}
];
const M={"SMS: School Management System": "I built the role-based flows for students, teachers and drivers inside a single app, including attendance, timetable and live pickup tracking. A web version of the same product is live too.", "Dravya RO User app": "I built this app and its technician partner app end to end, from the booking flow and parts shop to the Google Play release.", "Dravya RO Partner app": "I built the technician workflow: duty toggle, new job requests with accept or reject, daily schedule and an earnings dashboard.", "Janta Sewa": "Built both apps in Flutter with GetX.", "Fresh Hen": "I’m building the customer storefront and the admin app, including custom roles and permissions for the admin team.", "Gym app": "I’m building all three interfaces in Flutter with BLoC, from gym discovery and hourly booking to the trainer’s plan and library tools.", "DAMS Alpha": "I worked on this native Android app in Kotlin for a large medical education platform.", "DAMS Partner": "I built screens, Redux state management and API integration for the partner and student registration flows.", "DAMS Nursing": "I worked on the learning experience in React Native: video lectures, test series and the daily quiz."};P.forEach(p=>p.m=M[p.n]);

const BASE=import.meta.env.BASE_URL;
const fix=o=>JSON.parse(JSON.stringify(o),(k,v)=>typeof v==="string"&&v.startsWith("assets/")?BASE+v:v);
export const photo=BASE+PHOTO;
export const shots=fix(SHOTS);
export const banners=fix(BANNERS);
export {P};
