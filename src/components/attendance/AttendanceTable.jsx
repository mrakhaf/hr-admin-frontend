import React from 'react';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../ui/Table';

const AttendanceTable = ({ data, daysInMonth, loading = false }) => {
  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex px-2 py-1 text-xs font-semibold rounded-full";
    
    switch (status) {
      case 'COMPLETED':
        return (
          <span className={`${baseClasses} bg-green-100 text-green-800 border border-green-200`}>
            Selesai
          </span>
        );
      case 'TAP_IN_ONLY':
        return (
          <span className={`${baseClasses} bg-yellow-100 text-yellow-800 border border-yellow-200`}>
            Tap In
          </span>
        );
      case 'ABSENT':
        return (
          <span className={`${baseClasses} bg-red-100 text-red-800 border border-red-200`}>
            Absen
          </span>
        );
      default:
        return null;
    }
  };

  const getDailyStatus = (user, day) => {
    const status = user[day.toString()];
    return status || 'ABSENT';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <tr>
              <TableHead className="w-16">No</TableHead>
              <TableHead>ID Employee</TableHead>
              {/* Dynamic date columns */}
              {[...Array(daysInMonth)].map((_, index) => (
                <TableHead key={index + 1} className="text-center w-12">
                  {index + 1}
                </TableHead>
              ))}
              <TableHead className="text-center w-24">Hadir</TableHead>
              <TableHead className="text-center w-24">Selesai</TableHead>
              <TableHead className="text-center w-24">Tap In</TableHead>
              <TableHead className="text-center w-24">Absen</TableHead>
            </tr>
          </TableHeader>
          <TableBody>
            {data.map((user, index) => (
              <TableRow key={user.id} onClick={() => {}}>
                <TableCell className="font-medium">
                  {index + 1}
                </TableCell>
                <TableCell className="font-medium">
                  {user.id}
                </TableCell>
                {/* Dynamic date cells */}
                {[...Array(daysInMonth)].map((_, dayIndex) => {
                  const day = dayIndex + 1;
                  const status = getDailyStatus(user, day);
                  return (
                    <TableCell key={day.toString()} className="text-center">
                      {getStatusBadge(status)}
                    </TableCell>
                  );
                })}
                <TableCell className="text-center font-medium text-green-600">
                  {user.total_present}
                </TableCell>
                <TableCell className="text-center font-medium text-blue-600">
                  {user.total_completed}
                </TableCell>
                <TableCell className="text-center font-medium text-yellow-600">
                  {user.total_tap_in_only}
                </TableCell>
                <TableCell className="text-center font-medium text-red-600">
                  {user.total_absent}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AttendanceTable;