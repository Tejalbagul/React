import React from "react";
import { useTable } from "react-table";

const Table = () => {
    const data = React.useMemo(() => [
        { name: 'ayaam', age: 22, city: "nashik" },
        { name: 'ahana', age: 25, city: "nashik" },
        { name: 'peter', age: 24, city: "nashik" },
        { name: 'virat', age: 45, city: "nashik" },
    ], []);

    const columns = React.useMemo(() => [
        { Header: 'Name', accessor: 'name' },
        { Header: 'Age', accessor: 'age' },
        { Header: 'City', accessor: 'city' }
    ], []);

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
    } = useTable({
        columns,
        data
    });

    return (
        <div>
            <table {...getTableProps()} className="Table">
                <thead>
                    {headerGroups.map(headerGroup => (
                        <tr {...headerGroup.getHeaderGroupProps()}>
                            {headerGroup.headers.map(column => (
                                <th {...column.getHeaderProps()}>
                                    {column.render('Header')}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                    {rows.map(row => {
                        prepareRow(row);
                        return (
                            <tr {...row.getRowProps()}>
                                {row.cells.map(cell => (
                                    <td {...cell.getCellProps()}>
                                        {cell.render('Cell')}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
