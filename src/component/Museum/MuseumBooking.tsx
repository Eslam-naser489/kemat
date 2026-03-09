import { useState, useMemo } from "react";

const MuseumBooking = () => {
  // Ticket prices (ثابتة)
  const prices = {
    adult: 282,
    youth: 168,
    child: 80,
  };

  const extrasPrices = {
    booking: 40,
    person: 40,
  };

  // State
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tickets, setTickets] = useState({
    adult: 0,
    youth: 0,
    child: 0,
  });
  const [extras, setExtras] = useState({
    booking: false,
    person: false,
  });

  // حساب الإجمالي
  const total = useMemo(() => {
    let sum =
      tickets.adult * prices.adult +
      tickets.youth * prices.youth +
      tickets.child * prices.child;

    if (extras.booking) sum += extrasPrices.booking;

    if (extras.person) {
      const totalPersons =
        tickets.adult + tickets.youth + tickets.child;
      sum += totalPersons * extrasPrices.person;
    }

    return sum;
  }, [tickets, extras]);

  const handleCount = (type: "adult" | "youth" | "child", value: number) => {
    setTickets((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + value),
    }));
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow-md p-8 space-y-8">

        <h2 className="text-2xl font-bold text-[#05073C]">
          Book Your Visit
        </h2>

        {/* Date */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Select Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-xl p-3"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Select Time
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border rounded-xl p-3"
          />
        </div>

        {/* Tickets */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Tickets
          </h3>

          {Object.keys(prices).map((type) => (
            <div
              key={type}
              className="flex justify-between items-center mb-4"
            >
              <div>
                <p className="capitalize font-medium">
                  {type}
                </p>
                <p className="text-sm text-gray-500">
                  ${prices[type as keyof typeof prices]}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    handleCount(type as any, -1)
                  }
                  className="w-8 h-8 rounded-full bg-gray-200"
                >
                  -
                </button>

                <span className="w-6 text-center">
                  {tickets[type as keyof typeof tickets]}
                </span>

                <button
                  onClick={() =>
                    handleCount(type as any, 1)
                  }
                  className="w-8 h-8 rounded-full bg-gray-200"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Add Extras
          </h3>

          <div className="space-y-2">
            <label className="flex justify-between items-center">
              <span>Add Service per booking ($40)</span>
              <input
                type="checkbox"
                checked={extras.booking}
                onChange={() =>
                  setExtras((prev) => ({
                    ...prev,
                    booking: !prev.booking,
                  }))
                }
              />
            </label>

            <label className="flex justify-between items-center">
              <span>Add Service per person ($40)</span>
              <input
                type="checkbox"
                checked={extras.person}
                onChange={() =>
                  setExtras((prev) => ({
                    ...prev,
                    person: !prev.person,
                  }))
                }
              />
            </label>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center border-t pt-6">
          <span className="text-lg font-semibold">
            Total:
          </span>
          <span className="text-xl font-bold text-[#05073C]">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* Button */}
        <button
          disabled={!date || !time || total === 0}
          className="w-full bg-[#EB662B] text-white py-4 rounded-xl font-semibold disabled:opacity-50"
        >
          Book Now
        </button>

      </div>
    </section>
  );
};

export default MuseumBooking;
