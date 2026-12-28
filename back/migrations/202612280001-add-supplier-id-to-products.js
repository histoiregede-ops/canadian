'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const columns = await queryInterface.describeTable('Products');
    if (!columns.supplierId) {
      await queryInterface.addColumn('Products', 'supplierId', {
        type: Sequelize.INTEGER,
        allowNull: true
      });
    }
  },

  down: async (queryInterface) => {
    const columns = await queryInterface.describeTable('Products');
    if (columns.supplierId) {
      await queryInterface.removeColumn('Products', 'supplierId');
    }
  }
};
