import User from './User';
import Project from './Project';
import Category from './Category';
import Tag from './Tag';
import ProjectTag from './ProjectTag';
import ProjectImage from './ProjectImage';
import Comment from './Comment';
import Like from './Like';
import View from './View';

// Define associations

// User associations
User.hasMany(Project, { foreignKey: 'userId', as: 'projects' });
User.hasMany(Comment, { foreignKey: 'userId', as: 'comments' });
User.hasMany(Like, { foreignKey: 'userId', as: 'likes' });
User.hasMany(View, { foreignKey: 'userId', as: 'views' });

// Project associations
Project.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Project.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Project.hasMany(ProjectImage, { foreignKey: 'projectId', as: 'images' });
Project.hasMany(Comment, { foreignKey: 'projectId', as: 'comments' });
Project.hasMany(Like, { foreignKey: 'projectId', as: 'likes' });
Project.hasMany(View, { foreignKey: 'projectId', as: 'views' });

// Many-to-many: Projects and Tags
Project.belongsToMany(Tag, {
  through: ProjectTag,
  foreignKey: 'projectId',
  otherKey: 'tagId',
  as: 'tags',
});

Tag.belongsToMany(Project, {
  through: ProjectTag,
  foreignKey: 'tagId',
  otherKey: 'projectId',
  as: 'projects',
});

// Category associations
Category.hasMany(Project, { foreignKey: 'categoryId', as: 'projects' });

// ProjectImage associations
ProjectImage.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

// Comment associations
Comment.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Comment.belongsTo(Comment, { foreignKey: 'parentId', as: 'parent' });
Comment.hasMany(Comment, { foreignKey: 'parentId', as: 'replies' });

// Like associations
Like.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });
Like.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// View associations
View.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });
View.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Export all models
export {
  User,
  Project,
  Category,
  Tag,
  ProjectTag,
  ProjectImage,
  Comment,
  Like,
  View,
};

// Export as default object
export default {
  User,
  Project,
  Category,
  Tag,
  ProjectTag,
  ProjectImage,
  Comment,
  Like,
  View,
};
