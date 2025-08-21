import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { getUsers } from "../../server/users"
export default async function TableDemo() {
    const users=await getUsers();
  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">{user.username}</TableCell>
            <TableCell>{user.username}</TableCell>
            <TableCell>
  {user.createdAt ? new Date(user.createdAt).toLocaleString() : "—"}
</TableCell>
<TableCell className="text-right">
  {user.updatedAt ? new Date(user.updatedAt).toLocaleString() : "—"}
</TableCell>

            {/* <TableCell>{user.createdAt?.toLocaleString()}</TableCell>
            <TableCell className="text-right">{user.updatedAt?.toLocaleString()}</TableCell> */}
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
