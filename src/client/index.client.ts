import { sayHello } from "../shared/Hello";

print("Hello world, from client!");

game.ChildAdded.Connect((_child) => {
	sayHello();
});
