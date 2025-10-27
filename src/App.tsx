import { useState, useEffect } from "react";
import Button from "./components/Button.tsx";
import Modal from "./components/Modal.tsx";
import Form from "./components/Form.tsx";
import FormChildren from "./components/FormChildren.tsx";

type UserProps = {
  id: number;
  name: string;
  email: string;
  phone: string;
}

function App() {
  const [users, setUsers] = useState<UserProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [openAddModal, setOpenAddModal] = useState<boolean>(false);
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);
  const [openEditModal, setOpenEditModal] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserProps | null>(null);

  const delay = (timeout: number) => new Promise<void>(resolve => setTimeout(resolve, timeout));

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      await delay(1000);
      const storedUsers = localStorage.getItem("users");
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      }
      setIsLoading(false);
    })();
  }, []);

  const handleDelete = async (id: number) => {
    const updatedUsers = users
      .filter((user) => user.id !== id)
      .map((user, index) => ({ ...user, id: index + 1 }));

    setCurrentUser(null);
    setOpenDeleteModal(false);

    setIsLoading(true);
    await delay(500);

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);

    setIsLoading(false);
  };

  return (
    <>
      <div className="w-300 mx-auto mt-20">
        <h1 className="font-bold text-3xl">Users</h1>

        <div className="rounded-lg overflow-hidden shadow-xl mt-5">
          <table className="w-full">
            <thead className="bg-green-600 text-white">
            <tr className="[&>*]:py-4 [&>*]:text-left [&>*]:pl-6">
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {isLoading ? (
              <tr className="[&>*]:py-4 [&>*]:text-left [&>*]:pl-6">
                <td className="py-4 pl-6 text-2xl">Loading users . . .</td>
              </tr>
            ) :  users.length > 0 ? users.map((user) => (
              <tr key={user.id} className="[&>*]:py-4 [&>*]:pl-6 border-gray-200 border-b">
                <td className="font-bold">{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td className="flex gap-4">
                  <Button icon="Edit" iconPosition="end" onClick={() => {setOpenEditModal(true); setCurrentUser(user)}}>Edit</Button>
                  <Button color="red" icon="Trash2" iconPosition="end" onClick={() => {setOpenDeleteModal(true); setCurrentUser(user)}}>Delete</Button>
                </td>
              </tr>
            )) : (
              <tr className="[&>*]:py-4 [&>*]:text-left [&>*]:pl-6">
                <td className="py-4 pl-6 text-2xl">There are no users</td>
              </tr>
            )}
            </tbody>
          </table>
        </div>

        <div className="pt-10 z-10 float-right">
          <Button type="primary" color="green" onClick={() => setOpenAddModal(true)}>Add User</Button>
        </div>
      </div>

      {openDeleteModal && (
        <Modal open={openDeleteModal} onClose={() => setOpenDeleteModal(false)} title="Delete user">
          <div className="flex flex-col gap-5">
            <p>Are you sure you want to delete user "{currentUser?.name}" ?</p>
            <div className="flex gap-5 justify-end">
              <Button onClick={() => setOpenDeleteModal(false)}>Cancel</Button>
              <Button type="primary" color="red" icon="Trash2" iconPosition="end" onClick={() => currentUser !== null && handleDelete(currentUser.id)}>Delete</Button>
            </div>
          </div>
        </Modal>
      )}

      {openEditModal && (
        <Modal open={openEditModal} onClose={() => setOpenEditModal(false)} title="Edit user">
          <Form
            mode="edit"
            currentUser={currentUser}
            initialValues={currentUser || { name: "", email: "", phone: "" }}
            rules={{
              name: [
                { required: true, message: "Name is required" },
                { max: 30, message: "Name can have maximum 30 characters!" }
              ],
              email: [
                { required: true, message: "Email is required" },
                { type: "email", message: "Please enter a valid email" },
              ],
              phone: [
                { required: true, message: "Phone number is required" },
                { type: "phone", message: "Phone number must start with a single + and contain only digits" },
              ]
            }}
            onFinish={(values) => console.log("Edited:", values)}
            onFinishFailed={(errors) => console.log("Errors:", errors)}
            users={users}
            setUsers={setUsers}
            setOpen={setOpenEditModal}
            delay={delay}
            setIsLoading={setIsLoading}
          >
            {({values, errors, handleChange, handleSubmit}) => (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 min-w-100">
                <FormChildren values={values} errors={errors} handleChange={handleChange} />

                {/* Submit */}
                <div className="flex gap-5 justify-end">
                  <Button onClick={() => setOpenEditModal(false)}>Cancel</Button>
                  <Button htmlType="submit" type="primary" icon="Edit" iconPosition="end">Edit</Button>
                </div>
              </form>
            )}
          </Form>
        </Modal>
      )}

      {openAddModal && (
        <Modal open={openAddModal} onClose={() => setOpenAddModal(false)} title="Add new user">
          <Form
            mode="add"
            initialValues={{ name: "", email: "", phone: "" }}
            rules={{
              name: [
                { required: true, message: "Name is required" },
                { max: 30, message: "Name can have maximum 30 characters!" }
              ],
              email: [
                { required: true, message: "Email is required" },
                { type: "email", message: "Please enter a valid email" },
              ],
              phone: [
                { required: true, message: "Phone number is required" },
                { type: "phone", message: "Phone number must start with a single + and contain only digits" },
              ]
            }}
            onFinish={(values) => console.log("Added:", values)}
            onFinishFailed={(errors) => console.log("Errors:", errors)}
            users={users}
            setUsers={setUsers}
            setOpen={setOpenAddModal}
            delay={delay}
            setIsLoading={setIsLoading}
          >
            {({values, errors, handleChange, handleSubmit}) => (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 min-w-100">
                <FormChildren values={values} errors={errors} handleChange={handleChange} />

                {/* Submit */}
                <div className="flex gap-5 justify-end">
                  <Button onClick={() => setOpenAddModal(false)}>Cancel</Button>
                  <Button htmlType="submit" type="primary" color="green">Add</Button>
                </div>
              </form>
            )}
          </Form>
        </Modal>
      )}
    </>
  )
}

export default App;
