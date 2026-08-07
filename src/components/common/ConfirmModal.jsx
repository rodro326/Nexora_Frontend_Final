function ConfirmModal({ open, onClose, onConfirm }) {

  if (!open) return null;


  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


      <div className="bg-white rounded-2xl shadow-xl p-8 w-100">


        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Confirm Logout
        </h2>


        <p className="text-gray-500 mb-8">
          Are you sure you want to logout from your account?
        </p>



        <div className="flex justify-end gap-3">


          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 cursor-pointer"
          >
            Cancel
          </button>



          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 cursor-pointer"
          >
            Logout
          </button>


        </div>


      </div>


    </div>

  );

}


export default ConfirmModal;