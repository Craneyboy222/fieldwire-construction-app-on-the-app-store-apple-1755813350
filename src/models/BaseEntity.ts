import { Model, DataTypes } from 'sequelize';

class BaseEntity extends Model {
  public id!: number;
  public createdAt!: Date;
  public updatedAt!: Date;
}

export default BaseEntity;
