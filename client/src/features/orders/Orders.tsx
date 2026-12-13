import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import agent from "../../app/api/agent";
import PageHeading from "../../app/components/PageHeading";
import LoadingComponent from "../../app/layout/LoadingComponent";
import { Order } from "../../app/models/order"
import { currencyFormat } from "../../app/util/util";
import OrderDetailed from "./OrderDetailed";

export default function Orders() 
{
    const [orders, setOrders] = useState<Order[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedOrderNumber, setSelectedOrderNumber] = useState(0);

    useEffect(() => {
        agent.Orders.list()
            .then(orders => setOrders(orders))
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <LoadingComponent message="Loading orders..." />

    if (selectedOrderNumber > 0) return (
      <OrderDetailed 
        order={orders?.find(o => o.id === selectedOrderNumber)!}
        setSelectedOrder={setSelectedOrderNumber}
      />
    )

    return (
    <Stack spacing={3}>
    <PageHeading title="Your orders" subtitle="Keep track of your recent purchases." />
    {orders?.length === 0 ? (
      <Paper sx={{ p: { xs: 4, md: 6 }, textAlign: 'center' }}>
        <Typography color="text.secondary">
          You have not placed any orders yet.
        </Typography>
      </Paper>
    ) : (
    <TableContainer component={Paper} sx={{ overflowX: 'auto', border: 1, borderColor: 'divider' }}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Order number</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell align="right">Order Date</TableCell>
            <TableCell align="right">Order Status</TableCell>
            <TableCell align="right"></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders?.map((order) => (
            <TableRow
              key={order.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {order.id}
              </TableCell>
              <TableCell align="right">{currencyFormat(order.total)}</TableCell>
              <TableCell align="right">{order.orderDate.split('T')[0]}</TableCell>
              <TableCell align="right">{order.orderStatus}</TableCell>
              <TableCell align="right">
                    <Button onClick={() => setSelectedOrderNumber(order.id)}>
                      View
                      </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    )}
    </Stack>
    )
}