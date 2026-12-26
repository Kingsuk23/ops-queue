import AssigmentList from "@/components/assigment-list";
import DeleteAssignment from "@/components/delete-assignment";
import FormModal from "@/components/form-modal";

const Home = () => {
  return (
    <main>
      <div className="mt-9 md:max-w-3xl w-full px-2 mx-auto">
        <div className=" bg-neutral-100 rounded-lg p-4 flex flex-col space-y-4">
          <AssigmentList />
          <FormModal />
          <DeleteAssignment />
        </div>
      </div>
    </main>
  );
};

export default Home;
