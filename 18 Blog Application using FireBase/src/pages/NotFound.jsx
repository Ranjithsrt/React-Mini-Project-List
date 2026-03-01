import React from "react";
import Heading from "../components/Heading";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import { Cat, ArrowLeft, House } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-sky-100 px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-indigo-100 p-3 text-indigo-600">
            <Cat size={28} />
          </div>
        </div>

        <Heading headingText="404" text="Page Not Found" />

        <p className="mb-8 text-center text-sm text-slate-600">
          The page you are looking for does not exist, was moved, or the URL is incorrect.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/" className="flex-1">
            <Button className="w-full" type="primary">
              <span className="inline-flex items-center gap-2">
                <House size={16} />
                Go Home
              </span>
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
