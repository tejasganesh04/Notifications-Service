/*
 * User model — read-only reference to the AUTH_DB Users table.
 * The Notifications Service only reads email addresses from this table.
 * All writes (register, login) are owned by the API Gateway.
 */
module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    });
    return User;
};
