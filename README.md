# Project Showcase - Full-Stack Platform

A production-ready project showcase/portfolio platform built with Next.js 14+, TypeScript, MySQL, and Sequelize ORM. This application allows developers to showcase their projects with rich media, live demos, tech stack details, and engagement metrics.

## 🚀 Features

- **User Authentication**: Secure registration and login with NextAuth.js and JWT
- **Project Management**: Full CRUD operations for projects with rich markdown descriptions
- **Media Support**: Image galleries, thumbnails, and video embeds
- **Social Features**: Likes, comments, and user profiles
- **Analytics**: Track views, engagement, and project performance
- **Search & Filters**: Filter projects by category, tags, and search terms
- **Dark Mode**: Built-in theme switcher with system preference detection
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript support with strict mode

## 🛠 Technology Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **React Hook Form** - Performant form validation
- **Zod** - Schema validation
- **Framer Motion** - Animation library
- **TanStack Query** - Data fetching and caching

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Sequelize ORM** - MySQL database ORM
- **NextAuth.js** - Authentication solution
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT token generation

### Database
- **MySQL 8.0+** - Relational database
- **Sequelize** - ORM with migrations support

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ and npm
- MySQL 8.0+ database server
- Git

## 🔧 Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd project-showcase
```

### 2. Install dependencies

```bash
npm install
```

### 3. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE showcase_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=showcase_db
DB_USER=root
DB_PASSWORD=your_password

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-replace-with-random-string

# JWT Configuration
JWT_SECRET=your-jwt-secret-here-replace-with-random-string

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Project Showcase
NODE_ENV=development
```

**Important**: Replace `your-secret-key-here-replace-with-random-string` and `your-jwt-secret-here-replace-with-random-string` with actual random strings. You can generate them using:

```bash
openssl rand -base64 32
```

### 5. Database Sync & Seeding

Sync database tables:

```bash
npm run db:sync
```

Seed initial data (categories and admin user):

```bash
npm run db:seed
```

This will create:
- 10 project categories (Web Development, Mobile Apps, AI/ML, etc.)
- An admin user (email: `admin@example.com`, password: `Admin123!@#`)

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
project-showcase/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── (auth)/                   # Auth pages group
│   │   │   ├── login/                # Login page
│   │   │   └── register/             # Registration page
│   │   ├── (dashboard)/              # Dashboard pages group
│   │   │   └── dashboard/            # Main dashboard
│   │   ├── api/                      # API routes
│   │   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── projects/             # Project CRUD endpoints
│   │   │   └── categories/           # Categories endpoint
│   │   ├── projects/                 # Public project pages
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Homepage
│   │   └── globals.css               # Global styles
│   ├── components/                   # React components
│   │   ├── ui/                       # shadcn/ui components
│   │   └── shared/                   # Shared components
│   ├── lib/                          # Core utilities
│   │   ├── db/                       # Database configuration
│   │   │   ├── models/               # Sequelize models
│   │   │   ├── seeders/              # Database seeders
│   │   │   └── sequelize.ts          # Sequelize setup
│   │   ├── auth/                     # Auth configuration
│   │   ├── validations/              # Zod schemas
│   │   ├── utils/                    # Utility functions
│   │   └── constants/                # App constants
│   ├── hooks/                        # Custom React hooks
│   └── types/                        # TypeScript types
├── public/                           # Static assets
├── .env.example                      # Environment variables template
├── .env.local                        # Local environment (create this)
├── next.config.js                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json                      # Dependencies and scripts
```

## 🔑 Default Credentials

After running the seeder, you can log in with:

- **Email**: `admin@example.com`
- **Password**: `Admin123!@#`

**Important**: Change this password in production!

## 🗄 Database Schema

The application uses the following main models:

- **User** - User accounts with authentication
- **Project** - Project information and metadata
- **Category** - Project categories
- **Tag** - Project tags (many-to-many with projects)
- **ProjectImage** - Project gallery images
- **Comment** - Project comments with nested replies support
- **Like** - Project likes
- **View** - Analytics tracking

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints (login/logout)

### Projects
- `GET /api/projects` - List projects (with filters, pagination)
- `POST /api/projects` - Create project (auth required)
- `GET /api/projects/[id]` - Get single project
- `PUT /api/projects/[id]` - Update project (auth required)
- `DELETE /api/projects/[id]` - Delete project (auth required)

### Categories
- `GET /api/categories` - List all categories

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Database

For production, consider using:
- **PlanetScale** - Serverless MySQL platform
- **AWS RDS** - Managed MySQL service
- **Railway** - MySQL hosting

### Environment Variables

Make sure to set all environment variables in your deployment platform:

```env
DB_HOST=your-production-db-host
DB_PORT=3306
DB_NAME=showcase_db
DB_USER=your-db-user
DB_PASSWORD=your-db-password
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret
JWT_SECRET=your-production-jwt-secret
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production
```

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:sync` - Sync database schema
- `npm run db:seed` - Seed database with initial data

## 🎨 Customization

### Adding Categories

Edit `src/lib/db/seeders/seed.ts` to add or modify categories.

### Styling

- Global styles: `src/app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Theme colors: Modify CSS variables in `globals.css`

### Database Schema Changes

1. Modify models in `src/lib/db/models/`
2. Run `npm run db:sync` (development only)
3. For production, use Sequelize migrations

## 🔐 Security Considerations

- Passwords are hashed with bcryptjs (10 rounds)
- JWT tokens for authentication
- Environment variables for sensitive data
- Input validation with Zod
- SQL injection prevention (Sequelize parameterized queries)
- CSRF protection with NextAuth

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For questions or support, please open an issue on GitHub.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- Vercel for hosting platform
- All contributors and users

---

Built with ❤️ using Next.js, TypeScript, and MySQL
