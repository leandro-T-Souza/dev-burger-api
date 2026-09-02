module.exports = {
  dialect: 'postgres',
  host: 'localhost',
  username: 'postgres', // <--- troca de admin pra postgres
  password: 'postgres', // <--- senha que você usou no docker
  database: 'devburger',
  port: 5432,
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
}