# Umoja Community - Design

## User Stories
## 1. User Stories

The following user stories describe what users should be able to do on the Umoja Community platform.

1. As a Member, I want to create an account so that I can join the Umoja Community platform.
2. As a Member, I want to view all available communities so that I can find groups that interest me.
3. As a Member, I want to search for communities by name so that I can easily find a specific community.
4. As a Member, I want to view community details so that I can understand the purpose of a community before joining.
5. As a Member, I want to join a community so that I can participate in its activities.
6. As an Admin, I want to create a community so that members can join and interact.
7. As an Admin, I want to manage community information so that the platform remains organized.

## 2. Roles

The Umoja Community platform has two main user roles.

### Admin
The Admin manages and controls the platform.

Responsibilities:
- Create new communities.
- Update community information.
- Delete inappropriate communities.
- Manage members.
- Monitor community activities.

### Member
A Member is a registered user of the platform.

Responsibilities:
- View available communities.
- Search for communities.
- View community details.
- Join communities.
- Participate in community activities.

### Platform level
- Admin: Control the whole platform.
- Member: Registered user of the whole platform.

### Community level
- Admin: Moderate one specific community.
- Member: Belongs to one specific community, can post and comment.

## 3. Entities

The platform has five main entities.

### 1. User
- id: Unique user identifier.
- name: Full name of the user.
- email: User's email address.
- password: Encrypted user password.
- role: Admin or Member.
- createdAt: Date the account was created.

### 2. Community
- id: Unique community identifier.
- name: Community name.
- description: Community description.
- type: Category of community.
- createdAt: Date the community was created.

### 3. Membership
- id: Unique membership identifier.
- userId: ID of the member.
- communityId: ID of the community.
- joinedAt: Date the member joined.

### 4. Post
- id: Unique post identifier.
- userId: ID of the author.
- communityId: ID of the community.
- content: Post content.
- createdAt: Date the post was created.

### 5. Comment
- id: Unique comment identifier.
- postId: ID of the post.
- userId: ID of the commenter.
- content: Comment text.
- createdAt: Date the comment was created.

## 4. API Design

The API allows the frontend to communicate with the backend.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=technology | Search communities by name |
| GET | /api/communities/:id | Get one community |
| POST | /api/communities | Create a new community |

### Expected HTTP Status Codes

- 200 OK: Request completed successfully.
- 201 Created: A new community was created.
- 404 Not Found: The requested community does not exist.
- 400 Bad Request: The request contains invalid data.

### Conclusion

The Umoja Community platform will provide a structured environment where members can discover and participate in communities. The system will use NestJS for backend development and REST API endpoints to manage community information. The design also provides a foundation for future features such as membership, posts, comments and user management.