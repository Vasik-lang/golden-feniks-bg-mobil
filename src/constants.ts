export const BASELINE_THEME = {
  Table: `
    width: 100%;
    font-size: 14px;
    max-height: 514px;
    overflow: scroll;
  `,
  Header: '',
  Body: '',
  BaseRow: `
    font-size: 14px;
  `,
  HeaderRow: `
    color: ${'white'};
  `,
  Row: `
    color: ${'blue'};

    &.disabled {
      color: ${'black'};
    }

    &:hover {
      color: ${'gray'};
    }

    &:not(:last-of-type) > .td {
      border-bottom: 1px solid ${'#EAD095'};
    }
  `,
  BaseCell: `
    padding: 6px 12px;
    background-color: transparent;
    color: white;
  `,
  HeaderCell: `
    font-weight: bold;
    border-bottom: 1px solid ${'#EAD095'};
    background-color: black;
    color: #EAD095;
    font-weight: 600;

    .resizer-handle {
      background-color: ${'purple'};
    }

    svg,
    path {
      fill: currentColor;
    }
  `,
  Cell: `
    &:focus {
      outline: dotted;
      outline-width: 1px;
      outline-offset: -1px;
    }
  `,
};

export const getMobileTheme = (columnWidths: string[]) => ({
  Table: `
    width: 100%;
    font-size: 14px;
    max-height: 514px;
    overflow: scroll;
    font-family: var(--font-roboto), sans-serif;
  `,
  Header: `
    border: 0;
    position: sticky;
    top: 0;
    z-index: 1;

  `,
  Body: `border: 0`,
  BaseRow: `
    background-color: black;
    border: 0;
    font-size: 14px;
    display: table;
    width: 100%;
    table-layout: fixed;
  `,
  HeaderRow: `
    border: 0;
    background-color: black;
    border-bottom: 1px solid #EAD095;
    color: white;
    display: table;
    width: 100%;
    table-layout: fixed;
  `,
  Row: `
    border: 0;
    color: blue;
    display: table;
    width: 100%;
    table-layout: fixed;

    &.disabled {
      color: black;
    }

    &:hover {
      color: gray;
    }

    &:not(:last-of-type) .td {
      border-bottom: 1px solid #EAD095;
    }
  `,
  BaseCell: `
    padding: 8px 0px 9px 8px;
    background-color: black;
    border: 0;
    color: white;
    display: table-cell;
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  HeaderCell: `
    border: 0;
   
    font-weight: 500;
    background-color: black;
    color: #EAD095;
    font-size: 15px; 
    display: table-cell;
    vertical-align: middle;
    padding: 8px 0px 9px 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-bottom: 1px solid #EAD095;

    ${columnWidths
      .map(
        (w, i) => `
          &:nth-of-type(${i + 1}) {
            width: ${w};
            min-width: ${w};
            max-width: ${w};
          }
        `,
      )
      .join('\n')}
  `,
  Cell: `
    border: 0;
    display: table-cell;
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    

    ${columnWidths
      .map(
        (w, i) => `
          &:nth-of-type(${i + 1}) {
            width: ${w};
            min-width: ${w};
            max-width: ${w};
          }
        `,
      )
      .join('\n')}
  `,
});
