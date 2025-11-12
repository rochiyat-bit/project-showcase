import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface ViewAttributes {
  id: string;
  projectId: string;
  userId?: string;
  ipAddress: string;
  userAgent: string;
  referer?: string;
  viewDate: Date;
  createdAt?: Date;
}

interface ViewCreationAttributes extends Optional<ViewAttributes, 'id' | 'viewDate'> {}

class View extends Model<ViewAttributes, ViewCreationAttributes> implements ViewAttributes {
  declare id: string;
  declare projectId: string;
  declare userId?: string;
  declare ipAddress: string;
  declare userAgent: string;
  declare referer?: string;
  declare viewDate: Date;
  declare readonly createdAt: Date;
}

View.init(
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
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    ipAddress: {
      type: DataTypes.STRING(45),
      allowNull: false,
    },
    userAgent: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    referer: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    viewDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'views',
    timestamps: true,
    updatedAt: false,
    indexes: [
      {
        fields: ['projectId'],
      },
      {
        fields: ['userId'],
      },
      {
        fields: ['viewDate'],
      },
    ],
  }
);

export default View;
