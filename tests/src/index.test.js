import axios from "axios";

const BACKEND_URL = "http://localhost:3000";

function sum(a, b) {
  return a + b;
}

describe("Authecation", () => {
  test("User is able to sign up only once", async () => {
    const Username = "arjun" + Math.random(); // arjun0.0217122
    const Password = "123456";

    const Response = await axios.post(`${BACKEND_URL}/api/v1/user/signup`, {
      Username: Username,
      Password: Password,
      type: "admin",
    });

    expect(Response.statusCode).toBe(200);

    const UpdatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      Username: Username,
      Password: Password,
      type: "admin",
    });

    expect(UpdatedResponse.statusCode).toBe(400);
  });

    test("signup succeeds if the username", async () => {
    const Username = "arjun" + Math.random(); // arjun0.0217122
    const Password = "123456";

    const Response = await axios.post(`${BACKEND_URL}/api/v1/user/signup`, {
      Username: Username,
      Password: Password,
      type: "admin",
    });

    expect(Response.statusCode).toBe(200);

    const UpdatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
      Username: Username,
      Password: Password,
      type: "admin",
    });

    expect(UpdatedResponse.statusCode).toBe(400);
  });

});
