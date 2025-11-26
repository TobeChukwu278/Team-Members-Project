// <%= members.id %>
// rule no 1. dont use JSON.stringify when trying to access object properties on an object in templates
// no 2. use json.stringify when json data wants to be displayed raw
// 
// 
// <% member.forEach(function(member) { %>
	// 		<p>Name: <%= member.name %> </p>
	// 		<p>Role: <%= member.role %> </p>
	// 		<p>Bio: <%= member.bio %> </p>
	// 		<p>Socials: <%= member.socials %> </p>
	// 		<p>Skills: <%= member.skills %> </p>
	// <% }) %>