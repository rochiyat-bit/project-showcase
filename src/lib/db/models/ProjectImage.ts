import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface ProjectImageAttributes {
  id: string;
  projectId: string;
  url: string;
  caption?: string;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProjectImageCreationAttributes extends Optional<ProjectImageAttributes, 'id' | 'order'> {}

class ProjectImage extends Model<ProjectImageAttributes, ProjectImageCreationAttributes> implements ProjectImageAttributes {
  declare id: string;
  declare projectId: string;
  declare url: string;
  declare caption?: string;
  declare order: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

ProjectImage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'projects',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    caption: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'project_images',
    timestamps: true,
    indexes: [
      {
        fields: ['projectId'],
      },
    ],
  }
);

export default ProjectImage;
