import sequelize, { testConnection } from '../sequelize';
import { Category, User } from '../models';
import { slugify } from '../../utils/slugify';

const categories = [
  {
    name: 'Web Development',
    description: 'Full-stack web applications, websites, and web services',
    icon: '🌐',
    color: '#3B82F6',
  },
  {
    name: 'Mobile Apps',
    description: 'iOS, Android, and cross-platform mobile applications',
    icon: '📱',
    color: '#10B981',
  },
  {
    name: 'Design',
    description: 'UI/UX design, graphic design, and creative projects',
    icon: '🎨',
    color: '#F59E0B',
  },
  {
    name: 'AI & Machine Learning',
    description: 'Artificial intelligence, machine learning, and data science projects',
    icon: '🤖',
    color: '#8B5CF6',
  },
  {
    name: 'DevOps & Cloud',
    description: 'Infrastructure, deployment, and cloud computing solutions',
    icon: '☁️',
    color: '#06B6D4',
  },
  {
    name: 'Game Development',
    description: 'Video games, game engines, and interactive experiences',
    icon: '🎮',
    color: '#EF4444',
  },
  {
    name: 'Data Visualization',
    description: 'Charts, dashboards, and data analytics tools',
    icon: '📊',
    color: '#EC4899',
  },
  {
    name: 'Blockchain',
    description: 'Cryptocurrency, DeFi, and blockchain applications',
    icon: '⛓️',
    color: '#F97316',
  },
  {
    name: 'IoT & Hardware',
    description: 'Internet of Things, robotics, and hardware projects',
    icon: '🔌',
    color: '#14B8A6',
  },
  {
    name: 'Open Source',
    description: 'Libraries, frameworks, and open-source contributions',
    icon: '💾',
    color: '#6366F1',
  },
];

async function seedDatabase() {
  try {
    // Test connection
    const connected = await testConnection();
    if (!connected) {
      console.error('Failed to connect to database');
      process.exit(1);
    }

    console.log('Seeding database...');

    // Seed categories
    for (const cat of categories) {
      const slug = slugify(cat.name);
      await Category.findOrCreate({
        where: { slug },
        defaults: { ...cat, slug },
      });
    }

    console.log(`✓ Seeded ${categories.length} categories`);

    // Create a demo admin user (optional)
    const [adminUser, created] = await User.findOrCreate({
      where: { email: 'admin@example.com' },
      defaults: {
        username: 'admin',
        email: 'admin@example.com',
        password: 'Admin123!@#', // Will be hashed by the beforeCreate hook
        fullName: 'Admin User',
        bio: 'Platform administrator',
        role: 'admin',
        isEmailVerified: true,
      },
    });

    if (created) {
      console.log('✓ Created admin user (email: admin@example.com, password: Admin123!@#)');
    } else {
      console.log('Admin user already exists');
    }

    console.log('✓ Database seeded successfully');
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase().then(() => {
    console.log('Seeding complete');
    process.exit(0);
  });
}

export default seedDatabase;
