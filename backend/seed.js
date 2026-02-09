const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Task = require('./models/Task');

// Sample data
const sampleUsers = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    password: 'admin123',
    role: 'Admin'
  },
  {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'user123',
    role: 'User'
  },
  {
    name: 'Amit Patel',
    email: 'amit@example.com',
    password: 'dev123',
    role: 'User'
  },
  {
    name: 'Neha Gupta',
    email: 'neha@example.com',
    password: 'manager123',
    role: 'Admin'
  },
  {
    name: 'Vikram Singh',
    email: 'vikram@example.com',
    password: 'test123',
    role: 'User'
  }
];

const sampleTasks = [
  {
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the new feature including API endpoints and user guide.',
    status: 'In Progress',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
  },
  {
    title: 'Fix authentication bug',
    description: 'Users are reporting login issues with the new authentication system. Investigate and resolve the problem.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) // 2 days from now
  },
  {
    title: 'Implement search functionality',
    description: 'Add search feature to the task management dashboard with filters for status and date range.',
    status: 'Completed',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
  },
  {
    title: 'Database optimization',
    description: 'Optimize database queries for better performance. Add indexes for frequently accessed fields.',
    status: 'In Progress',
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) // 10 days from now
  },
  {
    title: 'User interface redesign',
    description: 'Redesign the user interface to improve user experience and add modern design elements.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 days from now
  },
  {
    title: 'Security audit',
    description: 'Conduct a comprehensive security audit of the application and fix any vulnerabilities found.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
  },
  {
    title: 'Mobile app development',
    description: 'Develop a mobile application for iOS and Android platforms using React Native.',
    status: 'In Progress',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
  },
  {
    title: 'Performance testing',
    description: 'Perform load testing on the application to ensure it can handle high traffic volumes.',
    status: 'Completed',
    dueDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000) // 8 days from now
  },
  {
    title: 'API documentation',
    description: 'Create detailed API documentation using Swagger/OpenAPI specification.',
    status: 'Completed',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
  },
  {
    title: 'Unit test coverage',
    description: 'Increase unit test coverage to at least 80% for all critical components.',
    status: 'In Progress',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
  },
  {
    title: 'Email notification system',
    description: 'Implement email notifications for task assignments, deadlines, and status changes.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
  },
  {
    title: 'Data backup strategy',
    description: 'Implement automated backup strategy for database and user data.',
    status: 'Completed',
    dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000) // 12 days from now
  },
  {
    title: 'Multi-language support',
    description: 'Add support for multiple languages including Spanish, French, and German.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000) // 21 days from now
  },
  {
    title: 'Integration with third-party services',
    description: 'Integrate with popular third-party services like Slack, GitHub, and Google Calendar.',
    status: 'In Progress',
    dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000) // 12 days from now
  },
  {
    title: 'Dashboard analytics',
    description: 'Add analytics dashboard to show task completion rates, user activity, and project progress.',
    status: 'Pending',
    dueDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000) // 8 days from now
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
      console.log(`👤 Created user: ${user.name} (${user.email})`);
    }

    // Create tasks and assign to users
    const taskAssignments = [];
    for (let i = 0; i < sampleTasks.length; i++) {
      const taskData = sampleTasks[i];
      const randomUser = createdUsers[Math.floor(Math.random() * createdUsers.length)];
      
      const task = new Task({
        ...taskData,
        userId: randomUser._id
      });
      await task.save();
      taskAssignments.push({ task: task.title, user: randomUser.name });
      console.log(`📋 Created task: "${task.title}" assigned to ${randomUser.name}`);
    }

    console.log('\nDatabase seeded successfully!');
    console.log('\nSummary:');
    console.log(`   Users created: ${createdUsers.length}`);
    console.log(`   Tasks created: ${sampleTasks.length}`);
    
    console.log('\nLogin Credentials:');
    console.log('   Admin: rajesh@example.com / admin123');
    console.log('   User: priya@example.com / user123');
    console.log('   Developer: amit@example.com / dev123');
    console.log('   Manager: neha@example.com / manager123');
    console.log('   Tester: vikram@example.com / test123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run the seed function
seedDatabase();
