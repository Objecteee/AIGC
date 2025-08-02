/* eslint-disable no-undef */
'use strict';

module.exports = app => {
  const { STRING, INTEGER, DATE, DECIMAL, TINYINT, BIGINT } = app.Sequelize;

  const Bill = app.model.define('bill', {
    id: {
      type: BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: BIGINT,
      allowNull: false
    },
    amount: {
      type: DECIMAL(10, 2),
      allowNull: false
    },
    date: {
      type: DATE,
      allowNull: false
    },
    pay_type: {
      type: TINYINT(1),
      allowNull: false
    },
    remark: {
      type: STRING(255),
      allowNull: true
    },
    type_id: {
      type: INTEGER,
      allowNull: false
    },
    type_name: {
      type: STRING(50),
      allowNull: false
    },
    created_at: {
      type: DATE,
      defaultValue: DATE.NOW
    }
  }, {
    tableName: 'bills',
    timestamps: false // 因为你使用了 created_at 而不是 createdAt
  });

  return Bill;
};