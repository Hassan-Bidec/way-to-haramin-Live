import { Calendar, MapPin, Car, User as UserIcon, ArrowRight, Repeat } from "lucide-react";
import { Card, CardContent } from "./Card";
import { Button } from "./button";

export function RideCard({
  from,
  to,
  date,
  time,
  vehicleType,
  driverName,
  price,
  status,
  onFeedback,
  onCancel,
  onConfirm,
  type
}) {

  // Define mapping for status text
  const statusText = {
    1: "Pending",
    2: "Ongoing",
    3: "Confirmed",
    4: "Accepted by driver",
    7: "Completed",
    5: "Canceled",
    6: "Ongoing"
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Car className="w-6 h-6 text-primary" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{from}</span>
                {type === "Single Trip" ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  <Repeat className="w-4 h-4" />
                )}
                <span>{to}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>
                  {date} • {time}
                </span>
              </div>
            </div>
          </div>

          {/* 🔹 Status Badge */}
          <div className="flex justify-end">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold
                ${status === 7 && "bg-green-100 text-green-700"}   // Completed
                ${status === 3 && "bg-blue-100 text-blue-700"}    // Ongoing
                ${status === 5 && "bg-red-100 text-red-700"}      // Cancelled
                ${[1,2].includes(status) && "bg-yellow-100 text-yellow-700"} // Pending / Confirmed
              `}
            >
              {statusText[status]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Vehicle</p>
            <p>{vehicleType}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Driver</p>
            <div className="flex items-center gap-1">
              <UserIcon className="w-4 h-4" />
              <span>{driverName || "To be assigned"}</span>
            </div>
          </div>

          {price > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Offered Price</p>
              <p className="font-semibold text-[#0E3C2F]">
                {price ? `SAR ${price}` : "Not Available"}
              </p>
            </div>
          )}
        </div>

        {status === 5 && onFeedback && (
          <div className="mt-4">
            <Button variant="outline" className="w-full" onClick={onFeedback}>
              Leave Feedback
            </Button>
          </div>
        )}

        <div className="flex gap-2 mt-4">
          {status === 1 && onCancel && (
            <div className="w-full">
              <Button
                variant="outline"
                className="w-full bg-[#FF0000] text-white textdestructive"
                onClick={onCancel}
              >
                Cancel Ride
              </Button>
            </div>
          )}

          {status === 1 && price > 0 && onConfirm && (
            <div className="w-full">
              <Button
                className="w-full bg-[#0E3C2F] hover:bg-[#0E3C2F]/90 text-white"
                onClick={onConfirm}
              >
                Confirm Ride
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
