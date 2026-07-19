🐾 Stray-Connect

Connecting communities to protect and care for stray animals.

Stray-Connect is a community-driven platform that empowers citizens, volunteers, NGOs, and animal welfare organizations to report, track, and respond to stray animal incidents. The platform simplifies rescue coordination, promotes adoption, and helps build a stronger network for animal welfare.

⸻

🌟 Features

* 📍 Report stray animal sightings with GPS location
* 📷 Upload photos of animals
* 🚑 Request emergency rescue assistance
* 🏥 Connect with nearby NGOs and volunteers
* 🍖 Discover feeding locations
* 🏡 Support animal adoption
* 💉 Track injured or rescued animals
* 🔔 Real-time notifications and status updates
* 👤 Secure user authentication and role-based access
* 📊 Admin dashboard for monitoring reports and community activity

⸻

🛠️ Tech Stack

Frontend

* Angular 21
* TypeScript
* Tailwind CSS
* Angular Signals
* Angular Router

Backend

* ASP.NET Core Web API (.NET)
* Entity Framework Core
* JWT Authentication

Database

* SQL Server

Maps & Storage

* Google Maps API or Leaflet
* Cloud image storage (Azure Blob Storage or AWS S3)

DevOps

* GitHub
* GitHub Actions
* Docker (planned)

⸻

📂 Project Structure

stray-connect/
│
├── backend/
│   └── StrayConnect.Api/
│
├── frontend/
│   └── stray-connect-web/
│
├── database/
│   ├── migrations/
│   └── scripts/
│
├── docs/
│
├── .github/
│   └── workflows/
│
└── README.md

⸻

🚀 Getting Started

Prerequisites

* Node.js 22 LTS or later
* Angular CLI 21
* .NET 9 SDK
* SQL Server
* Git

Clone the Repository

git clone https://github.com/<your-username>/stray-connect.git
cd stray-connect

Frontend

cd frontend/stray-connect-web
npm install
ng serve

Navigate to:

http://localhost:4200

Backend

cd backend/StrayConnect.Api
dotnet restore
dotnet run

⸻

🗺️ Roadmap

* User registration and authentication
* Report stray animal sightings
* Interactive map with live reports
* Rescue request workflow
* Volunteer management
* NGO portal
* Animal adoption module
* Feeding point management
* Push notifications
* Mobile application
* AI-powered animal detection and duplicate report identification

⸻

🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

Please ensure your code follows the project’s coding standards and includes appropriate tests where applicable.

⸻

📜 License

This project is licensed under the MIT License.

⸻

❤️ Vision

Our vision is to create a platform where every citizen can contribute to the safety and well-being of stray animals through technology, collaboration, and compassion.

Together, we can make every report count and every rescue possible.