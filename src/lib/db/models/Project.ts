import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface ProjectAttributes {
  id: string;
  userId: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  categoryId: string;
  techStack: string[];
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProjectCreationAttributes extends Optional<ProjectAttributes, 'id' | 'slug' | 'status' | 'featured' | 'viewCount' | 'likeCount' | 'commentCount'> {}

class Project extends Model<ProjectAttributes, ProjectCreationAttributes> implements ProjectAttributes {
  declare id: string;
  declare userId: string;
  declare title: string;
  declare slug: string;
  declare shortDescription: string;
  declare description: string;
  declare thumbnail: string;
  declare liveUrl?: string;
  declare githubUrl?: string;
  declare videoUrl?: string;
  declare status: 'draft' | 'published' | 'archived';
  declare featured: boolean;
  declare categoryId: string;
  declare techStack: string[];
  declare viewCount: number;
  declare likeCount: number;
  declare commentCount: number;
  declare publishedAt?: Date;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Project.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [3, 100],
      },
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },
    shortDescription: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        len: [10, 500],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: [50, 50000],
      },
    },
    thumbnail: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    liveUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    githubUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    videoUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    status: {
      type: DataTypes.ENUM('draft', 'published', 'archived'),
      allowNull: false,
      defaultValue: 'draft',
    },
    featured: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id',
      },
      onDelete: 'RESTRICT',
    },
    techStack: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    viewCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    likeCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    commentCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'projects',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['slug'],
      },
      {
        fields: ['userId'],
      },
      {
        fields: ['categoryId'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['featured'],
      },
      {
        fields: ['publishedAt'],
      },
    ],
  }
);

export default Project;
