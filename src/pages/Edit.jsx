import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRealEstate, updateRealEstate } from "../api/realEstateService";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);

  const inputClassName =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";
  const labelClassName = "text-sm font-medium text-gray-700";

  const [form, setForm] = useState({
    name: "",
    real_state_type: "house",
    street: "",
    external_number: "",
    internal_number: "",
    neighborhood: "",
    city: "",
    country: "",
    rooms: "",
    bathrooms: "",
    comments: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setErrors([]);
      const res = await getRealEstate(id);
      setForm(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    if (errors.length) setErrors([]);
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      await updateRealEstate(id, form);
      navigate("/");
    } catch (err) {
      const status = err?.response?.status;
      const payload = err?.response?.data;

      if (status === 422 && payload?.errors) {
        const list = Object.values(payload.errors).flat().filter(Boolean);
        setErrors(list.length ? list : ["Validation error. Please check input."]);
        return;
      }

      console.error(payload || err);
      setErrors([payload?.message || "Update failed"]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Edit Property</h1>
            <p className="mt-1 text-sm text-gray-600">
              Update the details below and save your changes.
            </p>
          </div>

          {errors.length > 0 && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
            >
              <div className="font-semibold">Please fix the following:</div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {errors.map((msg, idx) => (
                  <li key={idx}>{msg}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className={labelClassName}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="real_state_type" className={labelClassName}>
                  Type
                </label>
                <select
                  id="real_state_type"
                  name="real_state_type"
                  value={form.real_state_type}
                  onChange={handleChange}
                  className={inputClassName}
                >
                  <option value="house">House</option>
                  <option value="department">Department</option>
                  <option value="land">Land</option>
                  <option value="commercial_ground">Commercial</option>
                </select>
              </div>

              <div>
                <label htmlFor="street" className={labelClassName}>
                  Street
                </label>
                <input
                  id="street"
                  name="street"
                  value={form.street}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="external_number" className={labelClassName}>
                  External No
                </label>
                <input
                  id="external_number"
                  name="external_number"
                  value={form.external_number}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="internal_number" className={labelClassName}>
                  Internal No
                </label>
                <input
                  id="internal_number"
                  name="internal_number"
                  value={form.internal_number || ""}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="neighborhood" className={labelClassName}>
                  Neighborhood
                </label>
                <input
                  id="neighborhood"
                  name="neighborhood"
                  value={form.neighborhood}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="city" className={labelClassName}>
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="country" className={labelClassName}>
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="rooms" className={labelClassName}>
                  Rooms
                </label>
                <input
                  id="rooms"
                  name="rooms"
                  type="number"
                  value={form.rooms}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="bathrooms" className={labelClassName}>
                  Bathrooms
                </label>
                <input
                  id="bathrooms"
                  name="bathrooms"
                  type="number"
                  step="0.5"
                  value={form.bathrooms}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="comments" className={labelClassName}>
                  Comments
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  value={form.comments || ""}
                  onChange={handleChange}
                  className={`${inputClassName} min-h-24 resize-y`}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
