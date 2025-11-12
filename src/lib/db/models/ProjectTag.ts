import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface ProjectTagAttributes {
  id: string;
  projectId: string;
  tagId: string;
  createdAt?: Date;
}

interface ProjectTagCreationAttributes extends Optional<ProjectTagAttributes, 'id'> {}

class ProjectTag extends Model<ProjectTagAttributes, ProjectTagCreationAttributes> implements ProjectTagAttributes {
  declare id: string;
  declare projectId: string;
  declare tagId: string;
  declare readonly createdAt: Date;
}

ProjectTag.init(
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
    tagId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tags',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    tableName: 'project_tags',
    timestamps: true,
    updatedAt: false,
    indexes: [
      {
        unique: true,
        fields: ['projectId', 'tagId'],
      },
    ],
  }
);

export default ProjectTag;
