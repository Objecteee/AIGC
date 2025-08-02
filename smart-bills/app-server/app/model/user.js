/* eslint-disable no-undef */
'use strict'

module.exports = app => {
    const { INTEGER, STRING, DATE } = app.Sequelize;
    const User = app.model.define('user', {
        id: {
            type: INTEGER,
            primaryKey: true,
            autoIncrement: true,
            comment: '用户唯一标识'
        },
        username: {
            type: STRING(50),
            allowNull: false,
            unique: true,
            comment: '用户名'
        },
        password: {
            type: STRING(100),
            allowNull: false,
            comment: '加密后的密码'
        },
        avatar: {
            type: STRING(255),
            comment: '头像URL'
        },
        signature: {
            type: STRING(200),
            comment: '用户签名'
        },
        ctime: {
            type: DATE,
            allowNull: false,
            defaultValue: app.Sequelize.NOW,
            comment: '创建时间'
        }
    }, {
        tableName: 'user',
        comment: '用户信息表',
        indexes: [
            {
                unique: true,
                fields: ['username'],
                name: 'idx_username'
            }
        ]
    });
    return User;
}

