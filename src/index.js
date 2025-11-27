const fastify = require('fastify')({ logger: true });
const fastifyStatic = require('@fastify/static')
const members = require('../members')
const path = require('path');

// adding static file folder
fastify.register(fastifyStatic, {
	root: path.join(__dirname, '..', 'public'),
	 prefix: '/public/'
})

// views engine
fastify.register(require('@fastify/view'), {
	engine: {
		ejs: require('ejs')
	},
	root: path.join(__dirname, 'views'),
});

fastify.get('/', (req, res) => {
	return res.view('index.ejs', {
		title: 'Home Page',
		name: 'TobeChukwu', 
		heading: 'Team members',
		members: members
	})
})

fastify.get('/team/:id', (req, res) => {

	try {
		// const { id } = req.params.id;
		const id = Number(req.params.id);
		
		const member = members.find((member) => member.id === id);

		return res.view('card.ejs', {
		member: member,
		})
	} catch(error) {
		console.error(error);
	}
})

fastify.get('/about', (req, res) => {
	return res.view('about.ejs', {
		title: 'About Us',
		description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
	})
})



fastify.listen({port: 3000}, (err) => {
	if (err) throw err;
	console.log(`app runing on http://localhost:3000`);
})