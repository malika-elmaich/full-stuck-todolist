import mongoose from 'mongoose';

/**
 * Connect to MongoDB database
 * Supports both local MongoDB and MongoDB Atlas
 */
export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todolist';
    
    const connection = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`✅ MongoDB Connected: ${connection.connection.host}`);
    console.log(`📚 Database: ${connection.connection.name}`);

    return connection;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.error(error);
    console.error('Please ensure MongoDB is running or check your MONGODB_URI');
    console.error('If using MongoDB Atlas, confirm your cluster allows connections from this IP and your connection string is correct.');
    // Don't exit the process here — allow the server to run (with DB unavailable) so the developer
    // can fix environment issues without the whole app crashing. Return null to indicate failure.
    return null;
  }
};

/**
 * Disconnect from MongoDB database
 */
export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('✅ MongoDB Disconnected');
  } catch (error) {
    console.error('❌ Error disconnecting MongoDB:', error.message);
    process.exit(1);
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('🔗 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  Mongoose disconnected from MongoDB');
});

export default mongoose;
