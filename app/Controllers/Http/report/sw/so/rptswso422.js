'use strict';
const Helpers = use('Helpers');
const Antl = use('Antl');
const Utils = use('Utils');
const DBService = use('DBService');
var Excel = use('exceljs');
const path = require('path');

class rptswso422 {
  async onReportShippingMart({ request, response, auth }) {
    try {
      /****************************** Get Param *********************************/
      let { para } = request.get(['para']);
      var item = JSON.parse(para);

      const user = await auth.getUser();
      if (!user) {
        return response.send(Utils.response(false, 'Request failed!', null));
      }

      const p_crt_by = user.USER_ID;
      const p_language = request.header('accept-language', 'ENG');

      // Get parameters
      var file_nm = item.P_RPT_FILE || 'rpt_Shipping_Mart';
      var file_type = item.P_FILE_TYPE || '.xlsx';
      var file_new = file_nm + '_' + p_crt_by + file_type;

      var _resourcesPath = 'report/sw/so/rpt_Shipping_Mart.xlsx';
      var _store = 'SW_RPT_SWSO422';
      var _param = [item.P_CUSTOMER_NAME, item.P_LOCATION_NAME, item.P_DATE_TYPE, item.P_DT_FROM, item.P_DT_TO, item.P_ORDER_NO, item.P_LABEL_TYPE, item.P_LIST_CONTAINER ? item.P_LIST_CONTAINER.join(',') : ''];

      /****************************** Call store and write excel *********/
      // Call stored procedure
      var dt_data = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);

      if (!dt_data || dt_data.length === 0) {
        return response.send(Utils.response(false, 'No data found!', null));
      }

      console.log('dt_data:', JSON.stringify(dt_data.slice(0, 2), null, 2));

      // Read template file
      const templateFile = Helpers.resourcesPath(_resourcesPath);
      const workbook = new Excel.Workbook();
      await workbook.xlsx.readFile(templateFile);
      var worksheet = workbook.getWorksheet(1);

      /****************************** Group data by CONTAINER_NAME *********/
      const containerGroups = {};
      dt_data.forEach(row => {
        const key = row.CONTAINER_NAME || 'UNKNOWN';
        if (!containerGroups[key]) {
          containerGroups[key] = [];
        }
        containerGroups[key].push(row);
      });

      const containers = Object.keys(containerGroups);
      console.log(`Found ${containers.length} containers:`, containers);

      /****************************** Template settings (layout) *********/
      const TEMPLATE_HEIGHT = 22; // Số dòng cho mỗi container
      const VERTICAL_SPACING = 0; // Khoảng cách giữa các page

      /****************************** Loop through each container *********/
      for (let index = 0; index < containers.length; index++) {
        const containerKey = containers[index];
        const containerRows = containerGroups[containerKey];

        // Tính startRow cho mỗi container (layout 1x1)
        const startRow = index * (TEMPLATE_HEIGHT + VERTICAL_SPACING) + 1;
        const startCol = 1;

        console.log(`Creating page ${index + 1} for container: ${containerKey} at row ${startRow}`);

        // Tạo template cho container này
        await createPageForContainer(worksheet, containerRows, startRow, startCol, index + 1);
      }

      /****************************** Setup A4 printing *********/
      // 2 container (22 dòng) trên 1 trang A4 => 44 dòng / page
      const ROWS_PER_PAGE = TEMPLATE_HEIGHT * 2; // 44 rows per physical page
      setupExcelForA4Printing(worksheet, containers.length, ROWS_PER_PAGE, TEMPLATE_HEIGHT);

      /********* Function: Tạo 1 page cho 1 container *********/
      async function createPageForContainer(worksheet, rows, startRow, startCol, pageNumber) {
        const data = rows[0]; // Lấy dữ liệu đầu tiên của container

        // Insert Image IMAGE1.png at B1:F2
        try {
          const imagePath = path.join(process.cwd(), 'resources', 'assets', 'images', 'IMAGE1.png');
          const imageId = workbook.addImage({
            filename: imagePath,
            extension: 'png'
          });
          worksheet.addImage(imageId, {
            tl: { col: 1, row: startRow - 1 }, // B1
            br: { col: 6, row: startRow + 1 } // F2
          });
        } catch (e) {
          console.log('Error adding image:', e.message);
        }

        // Get unique styles trong container này (tách theo dấu ';')
        const allStyleCodes = [];
        rows.forEach(r => {
          if (r.STYLE_NO) {
            const parts = String(r.STYLE_NO).split(';');
            parts.forEach(p => {
              const code = p.trim();
              if (code) {
                allStyleCodes.push(code);
              }
            });
          }
        });
        const uniqueStyles = [...new Set(allStyleCodes)];

        // Row 1: COMPANY_NAME (merge A1:F1)
        const row1 = worksheet.getRow(startRow);
        row1.height = 45;

        const titleCell = row1.getCell(startCol + 1);
        titleCell.value = data.COMPANY_NAME || 'UNIPAX CO., LTD,';
        titleCell.font = { name: 'Calibri', size: 50, bold: true };
        titleCell.alignment = { vertical: 'middle', horizontal: 'center' };

        // Merge cells
        const mergeStart = worksheet.getCell(startRow, startCol + 1).address; // B1
        const mergeEnd = worksheet.getCell(startRow + 1, startCol + 5).address; // F2
        try {
          worksheet.mergeCells(`${mergeStart}:${mergeEnd}`);
        } catch (e) {
          /* ignore merge error */
        }

        // Row 2: hình (logo/hình thoi)
        const row2 = worksheet.getRow(startRow + 1);
        row2.height = 210;

        const stylesPerLine = 3;
        const styleLines = [];
        for (let i = 0; i < uniqueStyles.length; i += stylesPerLine) {
          styleLines.push(uniqueStyles.slice(i, i + stylesPerLine).join('; '));
        }

        const defaultFont = { name: 'Calibri', size: 35, bold: true };
        const setCellValue = (row, colOffset, value, options = {}) => {
          if (value === undefined || value === null || value === '') {
            return;
          }
          const cell = row.getCell(startCol + colOffset);
          cell.value = value;
          cell.font = options.font || defaultFont;
          const currentAlign = cell.alignment || {};
          const alignment = options.alignment || { vertical: 'middle' };
          cell.alignment = Object.assign({}, currentAlign, alignment);
        };

        const infoSectionStart = startRow + 2;
        let infoRowIndex = infoSectionStart;
        const addInfoRow = () => {
          const row = worksheet.getRow(infoRowIndex++);
          row.height = 38.3;
          return row;
        };

        const addLabelValueRow = (label, value, options = {}) => {
          const hasValue = value !== undefined && value !== null && value !== '';
          if (!hasValue && !options.alwaysShow) {
            return null;
          }
          const row = addInfoRow();
          if (label) {
            setCellValue(row, options.labelColOffset || 0, label, { font: options.labelFont || defaultFont });
          }
          const prefix = options.prefix !== undefined ? options.prefix : ': ';
          if (hasValue || options.alwaysShow) {
            setCellValue(row, options.valueColOffset === undefined ? 2 : options.valueColOffset, hasValue ? `${prefix}${value}` : '', { font: options.valueFont || defaultFont, alignment: options.valueAlignment });
          }
          return row;
        };

        // FACTORY
        addLabelValueRow('FACTORY', data.FACTORY);

        // BUYER + PO
        const poData = data.PO_SW_01 || '';
        const poLines = poData
          .split(/[;:,]/)
          .map(s => s.trim())
          .filter(s => s);
        if ((data.BUYER && data.BUYER.trim() !== '') || poLines.length) {
          const buyerRow = addInfoRow();
          if (data.BUYER) {
            setCellValue(buyerRow, 0, 'BUYER');
            setCellValue(buyerRow, 2, `: ${data.BUYER}`);
          }
          if (poLines.length) {
            const firstLine = poLines.shift();
            setCellValue(buyerRow, 4, 'PO');
            setCellValue(buyerRow, 5, `: ${firstLine}`);
          }
        }
        poLines.forEach(line => {
          const row = addInfoRow();
          setCellValue(row, 5, `: ${line}`);
        });

        // STYLE#
        if (styleLines.length) {
          const styleRow = addInfoRow();
          setCellValue(styleRow, 0, 'STYLE#');
          setCellValue(styleRow, 2, `: ${styleLines[0]}`);
          for (let i = 1; i < styleLines.length; i++) {
            const extraRow = addInfoRow();
            setCellValue(extraRow, 2, `: ${styleLines[i]}`);
          }
        }

        // ITEM
        addLabelValueRow('ITEM', data.ITEM);

        // Q'TY
        const totalQty = rows.reduce((sum, r) => sum + (parseInt(r.TOTAL_QTY) || 0), 0);
        addLabelValueRow("Q'TY", `${data.QTY || totalQty || 0} PCS`, { alwaysShow: true });

        // C/T NO
        addLabelValueRow('C/T NO', data.CONTAINER_NAME, {
          valueFont: { name: 'Calibri', size: 35, bold: true, color: { argb: 'FFFF0000' } }
        });

        // WEIGHT
        addLabelValueRow('WEIGHT', `${data.UNIT || 0} KG`, { alwaysShow: true });

        // MADE IN VIETNAM + ATTN
        const madeRow = addInfoRow();
        setCellValue(madeRow, 0, 'MADE IN VIETNAM');
        if (data.ATTN) {
          setCellValue(madeRow, 5, data.ATTN, { font: defaultFont });
        }

        // Thiết lập chiều cao row và canh giữa theo chiều dọc cho vùng thông tin đã sử dụng
        const infoSectionEnd = infoRowIndex - 1;
        if (infoSectionEnd >= infoSectionStart) {
          for (let r = infoSectionStart; r <= infoSectionEnd; r++) {
            const infoRow = worksheet.getRow(r);
            for (let c = startCol; c <= startCol + 5; c++) {
              const cell = infoRow.getCell(c);
              if (cell && cell.value !== null && cell.value !== undefined && cell.value !== '') {
                const currentAlign = cell.alignment || {};
                cell.alignment = Object.assign({}, currentAlign, { vertical: 'middle' });
              }
            }
          }
        }

        // Border khung ngoài page (A1:F22 cho mỗi container) - viền ngoài cùng, nét medium
        const pageTop = startRow;
        const pageBottom = startRow + TEMPLATE_HEIGHT - 1;
        const pageLeft = startCol; // bắt đầu từ cột A
        const pageRight = startCol + 5; // tới cột F

        for (let r = pageTop; r <= pageBottom; r++) {
          const pageRow = worksheet.getRow(r);
          for (let c = pageLeft; c <= pageRight; c++) {
            const cell = pageRow.getCell(c);
            const isTop = r === pageTop;
            const isBottom = r === pageBottom;
            const isLeft = c === pageLeft;
            const isRight = c === pageRight;

            // Chỉ kẻ viền cho mép ngoài giống khung hình
            if (isTop || isBottom || isLeft || isRight) {
              cell.border = {
                top: isTop ? { style: 'thick' } : {},
                left: isLeft ? { style: 'thick' } : {},
                bottom: isBottom ? { style: 'thick' } : {},
                right: isRight ? { style: 'thick' } : {}
              };
            }
            const topRow = worksheet.getRow(pageTop);
            for (let c = pageLeft; c <= pageRight; c++) {
              const cell = topRow.getCell(c);
              const existingBorder = cell.border || {};
              cell.border = Object.assign({}, existingBorder, {
                top: { style: 'thick' }
              });
            }
          }
        }

        // Row 20: Page number watermark
        const row20 = worksheet.getRow(startRow + 19);
        row20.getCell(startCol + 3).value = `Page ${pageNumber}`;
        row20.getCell(startCol + 3).font = { size: 52, color: { argb: 'FFE0E0E0' }, bold: true };
        row20.getCell(startCol + 3).alignment = { vertical: 'middle', horizontal: 'center' };

        console.log(`Page ${pageNumber} created for container: ${data.CONTAINER_NAME}`);
      }

      /********* Function: Setup Excel for A4 printing *********/
      function setupExcelForA4Printing(worksheet, totalContainers, rowsPerPage, templateHeight) {
        const startColumn = 'A';
        const endColumn = 'F';

        // Tổng số dòng thực sự có dữ liệu = số container * số dòng mỗi container
        const totalRows = totalContainers * templateHeight;

        // Set print area
        worksheet.pageSetup.printArea = `${startColumn}1:${endColumn}${totalRows}`;

        // Page setup
        worksheet.pageSetup.fitToPage = false;
        worksheet.pageSetup.scale = 40;
        worksheet.pageSetup.paperSize = 9; // A4
        worksheet.pageSetup.margins = {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          header: 0,
          footer: 0
        };
        worksheet.pageSetup.orientation = 'portrait';
        worksheet.pageSetup.horizontalCentered = true;

        // Add page break sau mỗi "tờ" in (mỗi tờ = rowsPerPage dòng = 2 container)
        const totalPages = Math.ceil((totalContainers * templateHeight) / rowsPerPage);
        for (let i = 1; i < totalPages; i++) {
          const breakRow = i * rowsPerPage;
          worksheet.getRow(breakRow).addPageBreak();
        }

        console.log('Print Area:', worksheet.pageSetup.printArea);
        console.log('Total Rows (data rows):', totalRows);
        console.log('Rows per Page (physical):', rowsPerPage);
      }

      /********* Save and return file ********/
      const reportFile = Helpers.tmpPath(file_new);
      await workbook.xlsx.writeFile(reportFile);
      return response.attachment(reportFile, file_new);
    } catch (e) {
      console.log(e);
      Utils.Logger({
        LVL: 'error',
        MODULE: 'Report',
        FUNC: 'onReportShippingMart',
        CONTENT: e.message
      });
      return response.send(Utils.response(false, e.message, null));
    }
  }
  async onReportShippingMart_NobLand({ request, response, auth }) {
    try {
      /****************************** Get Param *********************************/
      let { para } = request.get(['para']);
      var item = JSON.parse(para);

      const user = await auth.getUser();
      if (!user) {
        return response.send(Utils.response(false, 'Request failed!', null));
      }

      const p_crt_by = user.USER_ID;
      const p_language = request.header('accept-language', 'ENG');

      // Get parameters
      var file_nm = item.P_RPT_FILE || 'rpt_Shipping_Mart';
      var file_type = item.P_FILE_TYPE || '.xlsx';
      var file_new = file_nm + '_' + p_crt_by + file_type;

      var _resourcesPath = 'report/sw/so/rpt_Shipping_Mart.xlsx';
      var _store = 'SW_RPT_SWSO422';
      var _param = [item.P_CUSTOMER_NAME, item.P_LOCATION_NAME, item.P_DATE_TYPE, item.P_DT_FROM, item.P_DT_TO, item.P_ORDER_NO, item.P_LABEL_TYPE, item.P_LIST_CONTAINER ? item.P_LIST_CONTAINER.join(',') : ''];

      /****************************** Call store and write excel *********/
      // Call stored procedure
      var dt_data = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);

      if (!dt_data || dt_data.length === 0) {
        return response.send(Utils.response(false, 'No data found!', null));
      }

      console.log('dt_data:', JSON.stringify(dt_data.slice(0, 2), null, 2));

      // Read template file
      const templateFile = Helpers.resourcesPath(_resourcesPath);
      const workbook = new Excel.Workbook();
      await workbook.xlsx.readFile(templateFile);
      var worksheet = workbook.getWorksheet(1);

      /****************************** Group data by CONTAINER_NAME *********/
      const containerGroups = {};
      dt_data.forEach(row => {
        const key = row.CONTAINER_NAME || 'UNKNOWN';
        if (!containerGroups[key]) {
          containerGroups[key] = [];
        }
        containerGroups[key].push(row);
      });

      const containers = Object.keys(containerGroups);
      console.log(`Found ${containers.length} containers:`, containers);

      /****************************** Template settings (layout) *********/
      const TEMPLATE_HEIGHT = 22; // Số dòng cho mỗi container
      const VERTICAL_SPACING = 0; // Khoảng cách giữa các page

      /****************************** Loop through each container *********/
      for (let index = 0; index < containers.length; index++) {
        const containerKey = containers[index];
        const containerRows = containerGroups[containerKey];

        // Tính startRow cho mỗi container (layout 1x1)
        const startRow = index * (TEMPLATE_HEIGHT + VERTICAL_SPACING) + 1;
        const startCol = 1;

        console.log(`Creating page ${index + 1} for container: ${containerKey} at row ${startRow}`);

        // Tạo template cho container này
        await createPageForContainer(worksheet, containerRows, startRow, startCol, index + 1);
      }

      /****************************** Setup A4 printing *********/
      // 2 container (22 dòng) trên 1 trang A4 => 44 dòng / page
      const ROWS_PER_PAGE = TEMPLATE_HEIGHT * 3; // 44 rows per physical page
      setupExcelForA4Printing(worksheet, containers.length, ROWS_PER_PAGE, TEMPLATE_HEIGHT);

      /********* Function: Tạo 1 page cho 1 container *********/
      async function createPageForContainer(worksheet, rows, startRow, startCol, pageNumber) {
        const data = rows[0]; // Lấy dữ liệu đầu tiên của container

        // // Insert Image IMAGE1.png at B1:F2
        // try {
        //   const imagePath = path.join(process.cwd(), 'resources', 'assets', 'images', 'IMAGE1.png');
        //   const imageId = workbook.addImage({
        //     filename: imagePath,
        //     extension: 'png'
        //   });
        //   worksheet.addImage(imageId, {
        //     tl: { col: 1, row: startRow - 1 }, // B1
        //     br: { col: 6, row: startRow + 1 } // F2
        //   });
        // } catch (e) {
        //   console.log('Error adding image:', e.message);
        // }

        // Get unique styles trong container này (tách theo dấu ';')
        const allStyleCodes = [];
        rows.forEach(r => {
          if (r.STYLE_NO) {
            const parts = String(r.STYLE_NO).split(';');
            parts.forEach(p => {
              const code = p.trim();
              if (code) {
                allStyleCodes.push(code);
              }
            });
          }
        });
        const uniqueStyles = [...new Set(allStyleCodes)];

        // // Row 1: COMPANY_NAME (merge A1:F1)
        // const row1 = worksheet.getRow(startRow);
        // row1.height = 38.3;

        // const titleCell = row1.getCell(startCol + 1);
        // // titleCell.value = 'SHINWOO VINA';
        // titleCell.value = data.SELLER || 'UNIPAX CO., LTD,';
        // titleCell.font = { name: 'Calibri', size: 35, bold: true };
        // titleCell.alignment = { vertical: 'middle', horizontal: 'center' };

        // Merge cells
        // const mergeStart = worksheet.getCell(startRow, startCol + 1).address; // B1
        // const mergeEnd = worksheet.getCell(startRow + 1, startCol + 5).address; // F2
        // try {
        //   worksheet.mergeCells(`${mergeStart}:${mergeEnd}`);
        // } catch (e) {
        //   /* ignore merge error */
        // }

        // Row 2: hình (logo/hình thoi)
        // const row2 = worksheet.getRow(startRow);
        // row1.height = 38.3;
        // const titleCellRow2 = row2.getCell(startCol + 2);
        // // titleCell.value = 'SHINWOO VINA';
        // titleCellRow2.value = data.BUYER || '';
        // titleCellRow2.font = { name: 'Calibri', size: 35, bold: true };
        // titleCellRow2.alignment = { vertical: 'middle', horizontal: 'center' };
        // const row2 = worksheet.getRow(startRow + 1);
        // row2.height = 38.3;

        const stylesPerLine = 3;
        const styleLines = [];
        for (let i = 0; i < uniqueStyles.length; i += stylesPerLine) {
          styleLines.push(uniqueStyles.slice(i, i + stylesPerLine).join('; '));
        }

        const defaultFont = { name: 'Calibri', size: 35, bold: true };
        const setCellValue = (row, colOffset, value, options = {}) => {
          if (value === undefined || value === null || value === '') {
            return;
          }
          const cell = row.getCell(startCol + colOffset);
          cell.value = value;
          cell.font = options.font || defaultFont;
          const currentAlign = cell.alignment || {};
          const alignment = options.alignment || { vertical: 'middle' };
          cell.alignment = Object.assign({}, currentAlign, alignment);
        };

        const infoSectionStart = startRow;
        let infoRowIndex = infoSectionStart;
        const addInfoRow = () => {
          const row = worksheet.getRow(infoRowIndex++);
          row.height = 38.3;
          return row;
        };

        const addLabelValueRow = (label, value, options = {}) => {
          const hasValue = value !== undefined && value !== null && value !== '';
          if (!hasValue && !options.alwaysShow) {
            return null;
          }
          const row = addInfoRow();
          if (label) {
            setCellValue(row, options.labelColOffset || 0, label, { font: options.labelFont || defaultFont });
          }
          const prefix = options.prefix !== undefined ? options.prefix : ': ';
          if (hasValue || options.alwaysShow) {
            setCellValue(row, options.valueColOffset === undefined ? 2 : options.valueColOffset, hasValue ? `${prefix}${value}` : '', { font: options.valueFont || defaultFont, alignment: options.valueAlignment });
          }
          return row;
        };
        addLabelValueRow('SELLER', data.SELLER);
        addLabelValueRow('BUYER', data.BUYER_NBL);
        //addLabelValueRow('CONSIGNEE', data.CONSIGNEE);
        // FACTORY
        addLabelValueRow('CONSIGNEE', data.CONSIGNEE);

        // BUYER + PO
        const poData = data.PO_SW_01 || '';
        const poLines = poData
          .split(/[;:,]/)
          .map(s => s.trim())
          .filter(s => s);
        if ((data.BUYER && data.BUYER.trim() !== '') || poLines.length) {
          const buyerRow = addInfoRow();
          if (data.BUYER) {
            setCellValue(buyerRow, 0, 'BUYER');
            setCellValue(buyerRow, 2, `: ${data.BUYER}`);
          }
          if (poLines.length) {
            const firstLine = poLines.shift();
            setCellValue(buyerRow, 4, 'PO');
            setCellValue(buyerRow, 5, `: ${firstLine}`);
          }
        }
        poLines.forEach(line => {
          const row = addInfoRow();
          setCellValue(row, 5, `: ${line}`);
        });

        // STYLE#
        if (styleLines.length) {
          const styleRow = addInfoRow();
          setCellValue(styleRow, 0, 'STYLE#');
          setCellValue(styleRow, 2, `: ${styleLines[0]}`);
          for (let i = 1; i < styleLines.length; i++) {
            const extraRow = addInfoRow();
            setCellValue(extraRow, 2, `: ${styleLines[i]}`);
          }
        }

        // ITEM
        addLabelValueRow('ITEM', data.ITEM);

        // Q'TY
        const totalQty = rows.reduce((sum, r) => sum + (parseInt(r.TOTAL_QTY) || 0), 0);
        addLabelValueRow("Q'TY", `${data.QTY || totalQty || 0} PCS`, { alwaysShow: true });

        // C/T NO
        addLabelValueRow('C/T NO', data.CONTAINER_NAME, {
          valueFont: { name: 'Calibri', size: 35, bold: true, color: { argb: 'FFFF0000' } }
        });

        // WEIGHT
        addLabelValueRow('WEIGHT', `${data.UNIT || 0} KG`, { alwaysShow: true });

        // MADE IN VIETNAM + ATTN
        const madeRow = addInfoRow();
        setCellValue(madeRow, 0, 'MADE IN VIETNAM');
        if (data.ATTN) {
          setCellValue(madeRow, 5, data.ATTN, { font: defaultFont });
        }

        // Thiết lập chiều cao row và canh giữa theo chiều dọc cho vùng thông tin đã sử dụng
        const infoSectionEnd = infoRowIndex - 1;
        if (infoSectionEnd >= infoSectionStart) {
          for (let r = infoSectionStart; r <= infoSectionEnd; r++) {
            const infoRow = worksheet.getRow(r);
            for (let c = startCol; c <= startCol + 5; c++) {
              const cell = infoRow.getCell(c);
              if (cell && cell.value !== null && cell.value !== undefined && cell.value !== '') {
                const currentAlign = cell.alignment || {};
                cell.alignment = Object.assign({}, currentAlign, { vertical: 'middle' });
              }
            }
          }
        }

        // Border khung ngoài page (A1:F22 cho mỗi container) - viền ngoài cùng, nét medium
        const pageTop = startRow;
        const pageBottom = startRow + TEMPLATE_HEIGHT - 1;
        const pageLeft = startCol; // bắt đầu từ cột A
        const pageRight = startCol + 5; // tới cột F

        for (let r = pageTop; r <= pageBottom; r++) {
          const pageRow = worksheet.getRow(r);
          for (let c = pageLeft; c <= pageRight; c++) {
            const cell = pageRow.getCell(c);
            const isTop = r === pageTop;
            const isBottom = r === pageBottom;
            const isLeft = c === pageLeft;
            const isRight = c === pageRight;

            // Chỉ kẻ viền cho mép ngoài giống khung hình
            if (isTop || isBottom || isLeft || isRight) {
              cell.border = {
                top: isTop ? { style: 'thick' } : {},
                left: isLeft ? { style: 'thick' } : {},
                bottom: isBottom ? { style: 'thick' } : {},
                right: isRight ? { style: 'thick' } : {}
              };
            }
            const topRow = worksheet.getRow(pageTop);
            for (let c = pageLeft; c <= pageRight; c++) {
              const cell = topRow.getCell(c);
              const existingBorder = cell.border || {};
              cell.border = Object.assign({}, existingBorder, {
                top: { style: 'thick' }
              });
            }
          }
        }

        // Row 20: Page number watermark
        const row20 = worksheet.getRow(startRow + 19);
        row20.getCell(startCol + 3).value = `Page ${pageNumber}`;
        row20.getCell(startCol + 3).font = { size: 52, color: { argb: 'FFE0E0E0' }, bold: true };
        row20.getCell(startCol + 3).alignment = { vertical: 'middle', horizontal: 'center' };

        console.log(`Page ${pageNumber} created for container: ${data.CONTAINER_NAME}`);
      }

      /********* Function: Setup Excel for A4 printing *********/
      function setupExcelForA4Printing(worksheet, totalContainers, rowsPerPage, templateHeight) {
        const startColumn = 'A';
        const endColumn = 'F';

        // Tổng số dòng thực sự có dữ liệu = số container * số dòng mỗi container
        const totalRows = totalContainers * templateHeight;

        // Set print area
        worksheet.pageSetup.printArea = `${startColumn}1:${endColumn}${totalRows}`;

        // Page setup
        worksheet.pageSetup.fitToPage = false;
        worksheet.pageSetup.scale = 40;
        worksheet.pageSetup.paperSize = 9; // A4
        worksheet.pageSetup.margins = {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          header: 0,
          footer: 0
        };
        worksheet.pageSetup.orientation = 'portrait';
        worksheet.pageSetup.horizontalCentered = true;

        // Add page break sau mỗi "tờ" in (mỗi tờ = rowsPerPage dòng = 2 container)
        const totalPages = Math.ceil((totalContainers * templateHeight) / rowsPerPage);
        for (let i = 1; i < totalPages; i++) {
          const breakRow = i * rowsPerPage;
          worksheet.getRow(breakRow).addPageBreak();
        }

        console.log('Print Area:', worksheet.pageSetup.printArea);
        console.log('Total Rows (data rows):', totalRows);
        console.log('Rows per Page (physical):', rowsPerPage);
      }

      /********* Save and return file ********/
      const reportFile = Helpers.tmpPath(file_new);
      await workbook.xlsx.writeFile(reportFile);
      return response.attachment(reportFile, file_new);
    } catch (e) {
      console.log(e);
      Utils.Logger({
        LVL: 'error',
        MODULE: 'Report',
        FUNC: 'onReportShippingMart',
        CONTENT: e.message
      });
      return response.send(Utils.response(false, e.message, null));
    }
  }
}

module.exports = rptswso422;
