import moment from "moment"
let _1021051 = {
    print: async (that, reportInfo) => {
        let p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth, that.selectedEmpPK];
        let report_no =reportInfo.CODE;
        
        let excel = [];
        
        if(report_no == "01") {//working summary
            let startColDate = 8;
            let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
            let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

            let i=1;
            let hiddenCols = [];  
            let reportHeader = {};

            //header: update column name
            for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                reportHeader["A"+ i] = d.format("D");
                ++i;
            }
            //header : hide columns
            for (let j = i-1; j < 31; j++) {
                hiddenCols.push(j + startColDate);
            }

            excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [
                        { range: "A6:AZ7", data: reportHeader },//header
                        { range: "A1:AZ3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth] },//header
                    ],
                    insertRange2: [
                        { range: "B8:BB9", proc: "HR_RPT_1021051_WORKING_SUMMARY", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"] }
                    ],
                    hideColumns: hiddenCols
                },
            ];
        }

        if(report_no == '02') {//working detail
            p_param = [that.selectedOrg
                        , that.selectedWg
                        , that.selectedNation
                        , that.selectedSalType === 1 ? 'A' : 'R'
                        , that.selectedPeriod
                        , that.selectedMonth
                        , that.selectedFromDate
                        , that.selectedToDate
                        , that.selectedEmpPK
            ];

            let startColDate = 8;
            let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
            let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
            let i=1;
            let hiddenCols = [];  
            let reportHeader = {};

            //header: update column name
            for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                reportHeader["A"+ i] = d.format("D");
                ++i;
            }
            //header : hide columns
            for (let j = i-1; j < 31; j++) {
                hiddenCols.push(j + startColDate);
            }

            excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [
                        { range: "A6:AT7", data: reportHeader },//header
                        { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth.replace(/[^0-9]/g, '')] },//header
                    ],
                    insertRange2: [
                        { range: "B8:AY9", proc: "HR_RPT_1021051_WORKING_DETAIL", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"], procStyle: "HR_RPT_1021051_WORK_DTL_STYLE" }
                    ],

                    hideColumns: hiddenCols
                },
            ];
        }

        if(report_no == "03") { //absence summary
            p_param = [that.selectedOrg
                , that.selectedWg
                , that.selectedNation
                , that.selectedSalType === 1 ? 'A' : 'R'
                , that.selectedPeriod
                , that.selectedMonth
                , that.selectedFromDate
                , that.selectedToDate
                , that.selectedEmpPK
            ];

            let startColDate = 8;
            let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
            let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

            let i=1;
            let hiddenCols = [];  
            let reportHeader = {};

            //header: update column name
            for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                reportHeader["A"+ i] = d.format("D");
                ++i;
            }
            //header : hide columns
            for (let j = i-1; j < 31; j++) {
                hiddenCols.push(j + startColDate);
            }

            excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [
                        { range: "A6:AY7", data: reportHeader },//header
                        { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth.replace(/[^0-9]/g, '')] },//header
                    ],
                    insertRows: [
                        { startRow: 8, proc: "HR_RPT_1021051_ABSENCE_SUMMARY", params: [...p_param], dateColumns: ["JOIN_DT", "LEFT_DT"] }
                    ],
                    hideColumns: hiddenCols
                },
            ];
        }


        return excel;
    },


    getExcel: async (that, reportInfo) => {
        let excel = null;

        //vng-207 20240306 DY move sang DTB
        if(that.company["PARTNER_ID"] == "DY" || that.company["PARTNER_ID"] == "DTB") {
            excel = await getExcelDY(that, reportInfo);
        }

        if(that.company["PARTNER_ID"] == "SP") {
            excel = await getExcelSP(that, reportInfo);
        }

        if(that.company["PARTNER_ID"] == "GHS" || that.company["PARTNER_ID"] == "S") {
            excel = await getExcelGHS(that, reportInfo);
        }

        if(that.company["PARTNER_ID"] == "KPX") {
            excel = await getExcelKPX(that, reportInfo);
        }

        return excel;
    },

}


let getExcelDY = async (that, reportInfo) => {
    let p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth, that.selectedEmpPK]; //, that.selectedEmpPK
    let report_no =reportInfo.CODE;
    let excel = null;

    if(report_no == "04") {
        excel = null;
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }

        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let worksheet = exceljs.worksheet();

        const dsoMaster = {
            type: 'grid',
            selpro: 'HR_RPT_1021051_INDIVIDUAL_SHEET_M',
            para: p_param
        };

        const dsoDetail = {
            type: 'grid',
            selpro: 'HR_RPT_1021051_INDIVIDUAL_SHEET_D',
            para: p_param
        };
        let dataMaster = await that._dsoCall(dsoMaster, 'select', false);
        let dataDetail = await that._dsoCall(dsoDetail, 'select', false);
        if (dataDetail && dataDetail.length > 0) {
            let _startRow = 1;
            let _startCol = 1; // col A
            let _endRow = 51;
            let _endCol = 18 //col R

            let _rowCount = _endRow - _startRow + 1

            //copy trc
            for (let i = 0; i < dataMaster.length; i++) {
                let prevMaster = dataMaster[i - 1];
                let currMaster = dataMaster[i];

                let prevDetails = i > 0 ? dataDetail.filter(q => q["THR_EMP_PK"] == prevMaster["THR_EMP_PK"]) : [];
                let currDetails = dataDetail.filter(q => q["THR_EMP_PK"] == currMaster["THR_EMP_PK"]);

                if( i > 0) {
                    for (let j = 0; j < _rowCount; j++) {
                        let _sourceRow = _startRow + j + ((i - 1) * _rowCount);
                        let _targetRow = _startRow + j + (i * _rowCount);
                        exceljs.copyRow(_targetRow, _sourceRow, 'c');
                    }
    
                    worksheet.getRow(i * _rowCount).addPageBreak();
                }
                

                let insertData = (type) => {
                    let tmpIdx = type == "PREV" ? (i - 1) : i;
                    let tmpData = type == "PREV" ? {...prevMaster} : {...currMaster};
                    let tmpDetails = type == "PREV" ? [...prevDetails] : [...currDetails];

                    let _Row1 = 1 + (tmpIdx * _rowCount);
                    let _Row3 = 3 + (tmpIdx * _rowCount);
                    let _Row4 = 4 + (tmpIdx * _rowCount);
                    let _Row5 = 5 + (tmpIdx * _rowCount);
                    let _Row49 = 49 + (tmpIdx * _rowCount);
                    let _StartDetail = 8 + (tmpIdx * _rowCount);

                    //insert master
                    exceljs.getCellByAddress(that, `Q${_Row1}`).value = tmpData["WORK_MON"];
                    exceljs.getCellByAddress(that, `E${_Row3}`).value = tmpData["EMP_ID"];
                    exceljs.getCellByAddress(that, `O${_Row3}`).value = tmpData["ORG_NM"];
                    exceljs.getCellByAddress(that, `E${_Row4}`).value = tmpData["FULL_NAME"];
                    exceljs.getCellByAddress(that, `O${_Row4}`).value = tmpData["DIV"];
                    exceljs.getCellByAddress(that, `E${_Row5}`).value = tmpData["POS_TYPE"];
                    exceljs.getCellByAddress(that, `O${_Row5}`).value = tmpData["JOIN_DT"];
                    exceljs.getCellByAddress(that, `D${_Row49}`).value = tmpData["FULL_NAME"];

                    //insert detail
                    for (let _i = 0; _i < tmpDetails.length; _i++) {
                        let _DetailData = tmpDetails[_i];
                        if (_DetailData["IS_DISPLAY"] == 0) {
                            worksheet.getRow(_StartDetail + _i).hidden = true;
                        } else {
                            for (let _j = _startCol; _j <= _endCol; _j++) {
                                let _cell = exceljs.getCellByIndex(that, _StartDetail + _i, _j);
                                if (_cell.value != "" && _cell.value != null && isNaN(_cell.value)) {
                                    try {
                                        _cell.value = _DetailData[`${_cell.value}`];
                                    } catch (e) {
                                        //console.log(e.message);
                                    }
                                }
                            }
                        }
                    }
                }

                if(i > 0) insertData("PREV");
                if (i == dataMaster.length - 1) {
                    insertData("CURR");
                }
            }
        } else {
            that.showNotification("danger", that.$t("no_data_found"), "", 4000);
            return;
        }

        //download file excel sau khi xu ly xong
        await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
    }

    if(report_no == "05") {
        


        let l_from_dt = that.selectedFromDate;
        if(that.selectedSalType == 2) //ky resign
        {
            let dsoGetPeriod = {
            type: 'process',
            updpro: 'HR_RPT_1020050_GET_PERIOD',
            para: [that.selectedCompany, that.selectedSalType, that.selectedPeriod, that.selectedMonth ]
            };

            const activePeriod = await that._dsoCall(dsoGetPeriod, 'process', false);
            if(activePeriod) {
            l_from_dt = activePeriod[0].FROM_DT;
            }

        }

        let pa = [that.selectedOrg
            , that.selectedWg
            , that.selectedNation
            , that.selectedSalType === 1 ? 'A' : 'R'
            , that.selectedPeriod
            , that.selectedMonth
            , l_from_dt
            , that.selectedToDate
            , that.selectedEmpPK
        ];


        let headerRows=[];
        let headerRow1 = ["STT", "Mã NV", "Họ Tên", "Bộ Phận"];
        let headerRow2 = ["NO","Employee Code","Full Name","Division"];
        let colHiddens = [];

        let dsoDayType = {
            type: 'process',
            updpro: 'HR_RPT_1020050_GET_DAY_TYPE',
            para: [that.selectedCompany, l_from_dt, that.selectedToDate]
        };

        const dayTypes = await that._dsoCall(dsoDayType, 'process', false);




        let startDate = moment(String(l_from_dt), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
        let i = 0;

        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            let day  = dayTypes.find( q=> q["DD"] == (i+1) );

            headerRow1.push(d.format("DD MMM"));
            headerRow1.push("");
            headerRow1.push("");
            if(day["HOL_TYPE"] == null || day["HOL_TYPE"] == "") {
                headerRow2.push("TC 150%");
                headerRow2.push("TCĐ 180%");
                headerRow2.push("TCĐ 210%");
            } else if(day["HOL_TYPE"] == "SUN" ) {
                headerRow2.push("TCCN 200%");
                headerRow2.push("TCCNĐ 270%");
                headerRow2.push("TCCNĐ 270%");
                colHiddens.push(4+(i*3+2));
            }  else if( day["HOL_TYPE"] == "HOL") {
                headerRow2.push("TCCN 300%");
                headerRow2.push("TCCNĐ 390%");
                headerRow2.push("TCCNĐ 390%");
                colHiddens.push(4+(i*3+2));
            }
            
            i++;
        }
        for(; i < 31; i++) {
            headerRow1 = headerRow1.concat(["","",""]);
            headerRow2 = headerRow2.concat(["","",""]);
            colHiddens = colHiddens.concat(  [ 4+(i*3+1), 4+(i*3+2), 4+(i*3+3)   ] );
        }
        headerRow1 = headerRow1.concat(["Total","","","","","","", "Xác nhận"]);
        headerRow2 = headerRow2.concat(["TC 150%","TCĐ 180%","TCĐ 210%","TCCN 200%","TCCNĐ 270%","TCL 300%","TCLĐ 390%", ""]);

        headerRows.push(headerRow1);
        headerRows.push(headerRow2);

        excel = [
            //sheet1
            {
                sheet: 1,
                insertHeader: [
                    {
                        startRow: 5,
                        column: "DB", // cái này để copy cell+style ra cho nhung cot phia sau
                        merge: "cross",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                        data: headerRows,
                    },
                ],
                insertRange: [
                        { range: "A2:A2", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth] },//header
                ],
                insertRows: [
                    { startRow: 7, proc: "HR_RPT_1021051_OT_WORKING_DY", params: [...pa], dateColumns: ["JOIN_DT", "LEFT_DT"] }
                ],
                hideColumns: colHiddens
            },
        ];
    }

    return excel;
}



let getExcelSP = async (that, reportInfo) => {
    let p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth, that.selectedEmpPK]; //, that.selectedEmpPK
    let report_no =reportInfo.CODE;
    let excel = null;

    if(report_no == "04") {
        excel = null;
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }

        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let worksheet = exceljs.worksheet();

        const dsoMaster = {
            type: 'grid',
            selpro: 'HR_RPT_1021051_INDIVIDUAL_SHEET_M',
            para: p_param
        };

        const dsoDetail = {
            type: 'grid',
            selpro: 'HR_RPT_1021051_INDIVIDUAL_SHEET_D',
            para: p_param
        };
        let dataMaster = await that._dsoCall(dsoMaster, 'select', false);
        let dataDetail = await that._dsoCall(dsoDetail, 'select', false);
        if (dataDetail && dataDetail.length > 0) {
            let _startRow = 1;
            let _startCol = 1; // col A
            let _endRow = 51;
            let _endCol = 18 //col R

            let _rowCount = _endRow - _startRow + 1

            //copy trc
            for (let i = 0; i < dataMaster.length; i++) {
                let prevMaster = dataMaster[i - 1];
                let currMaster = dataMaster[i];

                let prevDetails = i > 0 ? dataDetail.filter(q => q["THR_EMP_PK"] == prevMaster["THR_EMP_PK"]) : [];
                let currDetails = dataDetail.filter(q => q["THR_EMP_PK"] == currMaster["THR_EMP_PK"]);

                if( i > 0) {
                    for (let j = 0; j < _rowCount; j++) {
                        let _sourceRow = _startRow + j + ((i - 1) * _rowCount);
                        let _targetRow = _startRow + j + (i * _rowCount);
                        exceljs.copyRow(_targetRow, _sourceRow, 'c');
                    }
    
                    worksheet.getRow(i * _rowCount).addPageBreak();
                }
                

                let insertData = (type) => {
                    let tmpIdx = type == "PREV" ? (i - 1) : i;
                    let tmpData = type == "PREV" ? {...prevMaster} : {...currMaster};
                    let tmpDetails = type == "PREV" ? [...prevDetails] : [...currDetails];

                    let _Row1 = 1 + (tmpIdx * _rowCount);
                    let _Row3 = 3 + (tmpIdx * _rowCount);
                    let _Row4 = 4 + (tmpIdx * _rowCount);
                    let _Row5 = 5 + (tmpIdx * _rowCount);
                    let _Row49 = 49 + (tmpIdx * _rowCount);
                    let _StartDetail = 8 + (tmpIdx * _rowCount);

                    //insert master
                    exceljs.getCellByAddress(that, `Q${_Row1}`).value = tmpData["WORK_MON"];
                    exceljs.getCellByAddress(that, `E${_Row3}`).value = tmpData["EMP_ID"];
                    exceljs.getCellByAddress(that, `O${_Row3}`).value = tmpData["ORG_NM"];
                    exceljs.getCellByAddress(that, `E${_Row4}`).value = tmpData["FULL_NAME"];
                    exceljs.getCellByAddress(that, `O${_Row4}`).value = tmpData["DIV"];
                    exceljs.getCellByAddress(that, `E${_Row5}`).value = tmpData["POS_TYPE"];
                    exceljs.getCellByAddress(that, `O${_Row5}`).value = tmpData["JOIN_DT"];
                    exceljs.getCellByAddress(that, `D${_Row49}`).value = tmpData["FULL_NAME"];

                    //insert detail
                    for (let _i = 0; _i < tmpDetails.length; _i++) {
                        let _DetailData = tmpDetails[_i];
                        if (_DetailData["IS_DISPLAY"] == 0) {
                            worksheet.getRow(_StartDetail + _i).hidden = true;
                        } else {
                            for (let _j = _startCol; _j <= _endCol; _j++) {
                                let _cell = exceljs.getCellByIndex(that, _StartDetail + _i, _j);
                                if (_cell.value != "" && _cell.value != null && isNaN(_cell.value)) {
                                    try {
                                        _cell.value = _DetailData[`${_cell.value}`];
                                    } catch (e) {
                                        //console.log(e.message);
                                    }
                                }
                            }
                        }
                    }
                }

                if(i > 0) insertData("PREV");
                if (i == dataMaster.length - 1) {
                    insertData("CURR");
                }
            }
        } else {
            that.showNotification("danger", that.$t("no_data_found"), "", 4000);
            return;
        }

        //download file excel sau khi xu ly xong
        await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
    }

    if(report_no == "05") {
        let l_from_dt = that.selectedFromDate;
        if(that.selectedSalType == 2) //ky resign
        {
            let dsoGetPeriod = {
            type: 'process',
            updpro: 'HR_RPT_1020050_GET_PERIOD',
            para: [that.selectedCompany, that.selectedSalType, that.selectedPeriod, that.selectedMonth ]
            };

            const activePeriod = await that._dsoCall(dsoGetPeriod, 'process', false);
            if(activePeriod) {
            l_from_dt = activePeriod[0].FROM_DT;
            }

        }

        let pa = [that.selectedOrg
            , that.selectedWg
            , that.selectedNation
            , that.selectedSalType === 1 ? 'A' : 'R'
            , that.selectedPeriod
            , that.selectedMonth
            , l_from_dt
            , that.selectedToDate
            , that.selectedEmpPK
        ];

        let headerRows=[];
        let headerRow1 = ["STT", "Mã NV", "Họ Tên", "Bộ Phận"];
        let headerRow2 = ["NO","Employee Code","Full Name","Division"];
        let colHiddens = [];

        let dsoDayType = {
            type: 'process',
            updpro: 'HR_RPT_1020050_GET_DAY_TYPE',
            para: [that.selectedCompany, l_from_dt, that.selectedToDate]
        };

        const dayTypes = await that._dsoCall(dsoDayType, 'process', false);




        let startDate = moment(String(l_from_dt), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
        let i = 0;

        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            let day  = dayTypes.find( q=> q["DD"] == (i+1) );

            headerRow1.push(d.format("DD MMM"));
            headerRow1.push("");
            headerRow1.push("");
            headerRow1.push("");
            if(day["HOL_TYPE"] == null || day["HOL_TYPE"] == "") {
            headerRow2.push("TC 150%");
            headerRow2.push("TCĐ 170%");
            headerRow2.push("TCĐ 200%");
            headerRow2.push("TCĐ 210%");
            } else if(day["HOL_TYPE"] == "SUN" ) {
            headerRow2.push("TCCN 200%");
            headerRow2.push("TCCNĐ 270%");
            headerRow2.push("");
            headerRow2.push("");
            colHiddens.push(4+(i*4+3));
            colHiddens.push(4+(i*4+4));
            }  else if( day["HOL_TYPE"] == "HOL") {
            headerRow2.push("TCCN 300%");
            headerRow2.push("TCCNĐ 390%");
            headerRow2.push("");
            headerRow2.push("");
            colHiddens.push(4+(i*4+3));
            colHiddens.push(4+(i*4+4));
            }
            
            i++;
        }
        for(; i < 31; i++) {
            headerRow1 = headerRow1.concat(["","","",""]);
            headerRow2 = headerRow2.concat(["","","",""]);
            colHiddens = colHiddens.concat(  [ 4+(i*4+1), 4+(i*4+2), 4+(i*4+3), 4+(i*4+4)   ] );
        }
        headerRow1 = headerRow1.concat(["Total","","","","","","","", "Xác nhận"]);
        headerRow2 = headerRow2.concat(["TC 150%","TCĐ 170%","TCĐ 200%","TCĐ 210%","TCCN 200%","TCCNĐ 270%","TCL 300%","TCLĐ 390%", ""]);

        headerRows.push(headerRow1);
        headerRows.push(headerRow2);

        excel = [
            //sheet1
            {
            sheet: 1,
            insertHeader: [
                {
                    startRow: 5,
                    column: "EG", // cái này để copy cell+style ra cho nhung cot phia sau
                    merge: "cross",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                    data: headerRows,
                },
            ],
            insertRange: [
                    { range: "A2:A2", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth]  },//header
            ],
            insertRows: [
                { startRow: 7, proc: "HR_RPT_1021051_OT_WORKING_SP", params: [...pa], dateColumns: ["JOIN_DT", "LEFT_DT"] }
            ],
            hideColumns: colHiddens
            },
        ];
    }

    return excel;
}

let getExcelGHS = async (that, reportInfo) => {
    let report_no =reportInfo.CODE;
    let p_param = [that.selectedOrg, that.selectedWg ? that.selectedWg : 'ALL', that.selectedNation ? that.selectedNation : 'ALL', that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth.replace(/[^0-9]/g, ''), that.selectedFromDate
    , that.selectedToDate];
    let excel = null;
    if(report_no == "01") {
        let startColDate = 8;
        let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

        let i=1;
        let hiddenCols = [];  
        let reportHeader = {};

        //header: update column name
        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            reportHeader["A"+ i] = d.format("D");
            ++i;
        }
        //header : hide columns
        for (let j = i-1; j < 31; j++) {
            hiddenCols.push(j + startColDate);
        }

        excel = [
            //sheet1
            {
                sheet: 1,
                insertRange: [
                    { range: "A4:AZ5", data: reportHeader },//header
                    { range: "A1:AZ3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth.replace(/[^0-9]/g, '')] },//header
                ],
                insertRange2: [
                    { range: "A7:AZ8", proc: "HR_RPT_1020050_WORKING_SUMMARY", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"], procStyle: "HR_RPT_1020050_WORKING_STY" }
                ],
                hideColumns: hiddenCols
            },
        ];
    }




    if(report_no == "10") { //working summary custom
        excel = null;
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let worksheet = exceljs.worksheet();
        exceljs.setWorksheet("Sheet1");
        let dateCols = ["JOIN_DT"];
        exceljs.setColumnType("date", dateCols);

        let headerRow = 5;
        let startColDate = 7;
        let startRow = 7;
        let rowOfRange = 2;
        let colMerges = ["A", "B", "C", "D", "E", "AL", "AM", "AN", "AO", "AP", "AQ", "AR", "AS", "AT", "AU", "AV", "AW", "AX", "AY", "AZ"];
        let _p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth, that.selectedEmpPK];

        const dsoComp = { type: 'grid', selpro: 'HR_RPT_1020050_COMPANY_INFO', para: [that.selectedOrg, that.selectedMonth]  };
        const dsoDayType =  { type: 'grid', selpro: 'HR_RPT_1020050_GET_DAY_TYPE', para:  [that.selectedCompany, that.selectedFromDateA, that.selectedToDate] };
        const dso = { type: 'grid', selpro: 'HR_RPT_1021051_WORKING_SUMMARY_GHS', para: _p_param  };
        let dataComp = await that._dsoCall(dsoComp, 'select', false);
        let dayTypes = await that._dsoCall(dsoDayType, 'select', false);
        let datas = await that._dsoCall(dso, 'select', false);

        if(datas && datas.length >0 ) {
            //comp infor
            try { exceljs.insertImage(that, dataComp[0]["COMP_PHOTO"].data, exceljs.getCellByAddress(that, "A1")); }catch {}
            exceljs.insertRange(that, "A1:BA3", dataComp[0]);

            datas.unshift({});//range template bỏ trống để xóa
            exceljs.insertRange2(that, "A7:BA8", datas);

            //delete range 1 do bị dính style
            datas.shift();
            worksheet.spliceRows(startRow, rowOfRange); 
            
            let idx = 0;
            for(let i =0; i< datas.length; i++) {
                //date info
                let startDate = moment(String(that.selectedFromDateA), "YYYYMMDD");
                let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
                idx = 0;
                
                colMerges.forEach( col => {
                    let cell = exceljs.getCellByAddress(that, col +(startRow + (rowOfRange*i) ));
                    if(cell.isMerged) worksheet.unMergeCells(cell.address);
                    
                    worksheet.mergeCells(`${col +(startRow + (rowOfRange*i) )}:${col +(startRow + (rowOfRange*i) + 1 )}`);
                });

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    if(i == 0) exceljs.getCellByIndex(that, headerRow, startColDate + idx).value = d.format("DD");
                    
                    let day  = dayTypes.find( q=> q["CAR_DATE"] == d.format("YYYYMMDD") );
                    
                    let cell1 = exceljs.getCellByIndex(that, startRow + (rowOfRange*i)    , startColDate + idx);
                    let cell2 = exceljs.getCellByIndex(that, startRow + (rowOfRange*i) + 1, startColDate + idx);
                    
                    if(day && (day.HOL_TYPE == "SUN" || day.HOL_TYPE == "HOL")) {
                        cell1.fill = { 
                            type: 'pattern',  pattern:'solid'
                            , fgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null) }
                            , bgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null)} 
                        };
                        cell2.fill = { 
                            type: 'pattern',  pattern:'solid'
                            , fgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null) }
                            , bgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null)} 
                        };
                    }
                    idx++;
                }
            }

            //header : hide columns date
            for (let j = idx; j < 31; j++) {
                worksheet.getColumn(startColDate + j).hidden = true;
            }

            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
        } else {
            that.showNotification("warning", that.$t("no_data_found"), "", 4000);
            return;
        }
    }

    if(report_no == "20") { //working summary custom
        excel = null;
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let worksheet = exceljs.worksheet();
        exceljs.setWorksheet("Sheet1");
        let dateCols = ["JOIN_DT"];
        exceljs.setColumnType("date", dateCols);

        let headerRow = 5;
        let startColDate = 7;
        let startRow = 7;
        let rowOfRange = 2;
        let colMerges = ["A", "B", "C", "D", "E", "AL", "AM", "AN", "AO", "AP", "AQ", "AR", "AS", "AT", "AU", "AV", "AW", "AX", "AY", "AZ"];
        let _p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth, that.selectedEmpPK];

        const dsoComp = { type: 'grid', selpro: 'HR_RPT_1020050_COMPANY_INFO', para: [that.selectedOrg, that.selectedMonth]  };
        const dsoDayType =  { type: 'grid', selpro: 'HR_RPT_1020050_GET_DAY_TYPE', para:  [that.selectedCompany, that.selectedFromDateA, that.selectedToDate] };
        const dso = { type: 'grid', selpro: 'HR_RPT_1021051_WORKING_SUMMARY_GHS', para: _p_param  };
        let dataComp = await that._dsoCall(dsoComp, 'select', false);
        let dayTypes = await that._dsoCall(dsoDayType, 'select', false);
        let datas = await that._dsoCall(dso, 'select', false);

        if(datas && datas.length >0 ) {
            //comp infor
            try { exceljs.insertImage(that, dataComp[0]["COMP_PHOTO"].data, exceljs.getCellByAddress(that, "A1")); }catch {}
            exceljs.insertRange(that, "A1:BA3", dataComp[0]);

            datas.unshift({});//range template bỏ trống để xóa
            exceljs.insertRange2(that, "A7:BA8", datas);

            //delete range 1 do bị dính style
            datas.shift();
            worksheet.spliceRows(startRow, rowOfRange); 
            
            let idx = 0;
            for(let i =0; i< datas.length; i++) {
                //date info
                let startDate = moment(String(that.selectedFromDateA), "YYYYMMDD");
                let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
                idx = 0;
                
                colMerges.forEach( col => {
                    let cell = exceljs.getCellByAddress(that, col +(startRow + (rowOfRange*i) ));
                    if(cell.isMerged) worksheet.unMergeCells(cell.address);
                    
                    worksheet.mergeCells(`${col +(startRow + (rowOfRange*i) )}:${col +(startRow + (rowOfRange*i) + 1 )}`);
                });

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    if(i == 0) exceljs.getCellByIndex(that, headerRow, startColDate + idx).value = d.format("DD");
                    
                    let day  = dayTypes.find( q=> q["CAR_DATE"] == d.format("YYYYMMDD") );
                    
                    let cell1 = exceljs.getCellByIndex(that, startRow + (rowOfRange*i)    , startColDate + idx);
                    let cell2 = exceljs.getCellByIndex(that, startRow + (rowOfRange*i) + 1, startColDate + idx);
                    
                    if(day && (day.HOL_TYPE == "SUN" || day.HOL_TYPE == "HOL")) {
                        cell1.fill = { 
                            type: 'pattern',  pattern:'solid'
                            , fgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null) }
                            , bgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null)} 
                        };
                        cell2.fill = { 
                            type: 'pattern',  pattern:'solid'
                            , fgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null) }
                            , bgColor:{ argb: day.HOL_TYPE == "SUN" ? '3bb7ff' :  (day.HOL_TYPE == "HOL" ? "eb8c34" : null)} 
                        };
                    }
                    idx++;
                }
            }

            //header : hide columns date
            for (let j = idx; j < 31; j++) {
                worksheet.getColumn(startColDate + j).hidden = true;
            }

            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
        } else {
            that.showNotification("warning", that.$t("no_data_found"), "", 4000);
            return;
        }
    }

    return excel;
}



let getExcelKPX = async (that, reportInfo) => {
    //let report_no =reportInfo.CODE;
    //let excel = null;

    let p_param = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedSalType === 1 ? 'A' : 'R', 
                    that.selectedPeriod, that.selectedMonth, that.selectedEmpPK, that.selectedFromDate , that.selectedToDate];
    let report_no =reportInfo.CODE;

    let excel = [];

    if(report_no == "01") {//working summary
        
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        exceljs.setColumnType("image", ["COMP_IMAGE"]);
        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let worksheet = exceljs.worksheet();

        const dsoCom = {
            type: 'grid',
            selpro: 'HR_RPT_1020050_COMPANY_INFO',
            para: [that.selectedOrg, that.selectedMonth]
        };
        let datasCom = await that._dsoCall(dsoCom, 'select', false);
        if(!datasCom || datasCom.length <= 0) {
            that.showNotification("warning", that.$t("no_data_found"), "", 2000);
            return;
        }
        const dsoData = {
            type: 'grid',
            selpro: 'HR_RPT_1021051_WORK_SUM_KPX',
            para: [...p_param]
        };
        let datasD= await that._dsoCall(dsoData, 'select', false);
        if(!datasD || datasD.length <= 0) {
            that.showNotification("warning", that.$t("no_data_found"), "", 2000);
            return;
        }

        let rowLe = (datasD.length *2);
        let startColDate = 8;
        let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

        let i=1;
        let hiddenCols = [];  
        let reportHeader = {};
        let startRow = 8;
        //header: update column name
        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            reportHeader["A"+ i] = d.format("D");
            ++i;
        }
        //header : hide columns
        for (let j = i-1; j < 31; j++) {
            hiddenCols.push(j + startColDate);
        }
        exceljs.insertRange(that, "A1:AZ5", datasCom[0]);
        exceljs.insertRange(that, "A6:AZ7",reportHeader );
        exceljs.insertRange2(that, "A8:BB9", datasD);
        var row2 = worksheet.getRow(rowLe + 9);
        row2.getCell(40).value = 'Ngày ' + datasCom[0].DD + ' tháng ' + datasCom[0].MM + ' năm ' + datasCom[0].YYYY;
        var row = worksheet.getRow(rowLe + 10 +startRow);
        row.getCell(3).value  = datasCom[0].PREPARE;
        row.getCell(11).value = datasCom[0].CHECKED;
        row.getCell(23).value = datasCom[0].MANAGER;
        row.getCell(41).value = datasCom[0].DIRECTOR;
        await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
        return null;
        // let startColDate = 8;
        // let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
        // let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

        // let i=1;
        // let hiddenCols = [];  
        // let reportHeader = {};

        // //header: update column name
        // for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
        //     reportHeader["A"+ i] = d.format("D");
        //     ++i;
        // }
        // //header : hide columns
        // for (let j = i-1; j < 31; j++) {
        //     hiddenCols.push(j + startColDate);
        // }

        // excel = [
        //     //sheet1
        //     {
        //         sheet: 1,
        //         insertRange: [
        //             { range: "A6:AZ7", data: reportHeader },//header
        //             { range: "A1:AZ21", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth] },//header
        //         ],
        //         insertRange2: [
        //             { range: "B8:BB9", proc: "HR_RPT_1021051_WORK_SUM_KPX", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"] }
        //         ],
        //         hideColumns: hiddenCols
        //     },
        // ];
    }

    if(report_no == '02') {//working detail
        p_param = [that.selectedOrg
                    , that.selectedWg
                    , that.selectedNation
                    , that.selectedSalType === 1 ? 'A' : 'R'
                    , that.selectedPeriod
                    , that.selectedMonth
                    , that.selectedFromDate
                    , that.selectedToDate
                    , that.selectedEmpPK
        ];

        let startColDate = 8;
        let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');
        let i=1;
        let hiddenCols = [];  
        let reportHeader = {};

        //header: update column name
        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            reportHeader["A"+ i] = d.format("D");
            ++i;
        }
        //header : hide columns
        for (let j = i-1; j < 31; j++) {
            hiddenCols.push(j + startColDate);
        }

        excel = [
            //sheet1
            {
                sheet: 1,
                insertRange: [
                    { range: "A6:AT7", data: reportHeader },//header
                    { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth.replace(/[^0-9]/g, '')] },//header
                ],
                insertRange2: [
                    { range: "B8:AY9", proc: "HR_RPT_1021051_WORK_DETAIL_KPX", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"], procStyle: "HR_RPT_1021051_WORK_DTL_STYLE" }
                ],

                hideColumns: hiddenCols
            },
        ];
    }


    if(report_no == "03") { //absence summary
        p_param = [that.selectedOrg
            , that.selectedWg
            , that.selectedNation
            , that.selectedSalType === 1 ? 'A' : 'R'
            , that.selectedPeriod
            , that.selectedMonth
            , that.selectedFromDate
            , that.selectedToDate
            , that.selectedEmpPK
        ];

        let startColDate = 8;
        let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
        let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

        let i=1;
        let hiddenCols = [];  
        let reportHeader = {};

        //header: update column name
        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
            reportHeader["A"+ i] = d.format("D");
            ++i;
        }
        //header : hide columns
        for (let j = i-1; j < 31; j++) {
            hiddenCols.push(j + startColDate);
        }

        excel = [
            //sheet1
            {
                sheet: 1,
                insertRange: [
                    { range: "A6:AY7", data: reportHeader },//header
                    { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [that.selectedOrg, that.selectedMonth.replace(/[^0-9]/g, '')] },//header
                ],
                insertRows: [
                    { startRow: 8, proc: "HR_RPT_1021051_ABS_SUM_KPX", params: [...p_param], dateColumns: ["JOIN_DT", "LEFT_DT"] }
                ],
                hideColumns: hiddenCols
            },
        ];
    }

    //MAU REPORT NEW
    // if(report_no == "01") { //working summary custom
    //     excel = null;
    //     let exceljs =  require("@/plugins/exceljs.js");
    //     if(!!exceljs) {
    //         exceljs = exceljs.default;
    //     }
    //     await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);

    //     let worksheet = exceljs.worksheet();
    //     exceljs.setWorksheet("Sheet1");

    //     let startRow = 12;
    //     let _p_param = [that.selectedOrg, that.selectedWg ? that.selectedWg : 'ALL',that.selectedNation ? that.selectedNation : 'ALL', that.selectedSalType === 1 ? 'A' : 'R', that.selectedPeriod, that.selectedMonth.replace(/[^0-9]/g, ''), that.selectedEmpPK];
    //     //const dsoComp = { type: 'grid', selpro: 'HR_RPT_1020050_COMPANY_INFO', para: [that.selectedOrg, that.selectedMonth]  };
    //     const dso = { type: 'grid', selpro: 'HR_RPT_1021051_WORK_SUM_KPX', para: _p_param  };
    //     //let dataComp = await that._dsoCall(dsoComp, 'select', false);
    //     let datas = await that._dsoCall(dso, 'select', false);
    //     let dept = Array.from(new Set(Array.from(datas, x => x["ORG_ID"])));

    //     if(datas && datas.length >0 ) {

    //         let startColDate = 3;
    //         let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
    //         let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

    //         let h=1;
    //         let reportHeader = [];
    //         let reportHeaderSun =[];

    //         //header: update column name
    //         for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
    //             reportHeader["A"+ h] = d.format("D-MMM");
    //             ++h;
    //             if (d.format('ddd') =='Sun'){
    //                 reportHeaderSun.push (d.format("D-MMM"));
    //             }
    //         }

    //         let mo= that.selectedMonth;
    //         let MM = mo.substr(4,2);
    //         let YYYY = mo.substr(0, 4);

    //         let header = { ...reportHeader, MM, YYYY};
    //         exceljs.insertRange(that, "A1:EH10", header);
    //         let end_hide= startColDate + ((31*4)) +1 ;
    //         let begin_hide= startColDate + ((h-1)*4) +1;

    //         //header : hide columns date
    //         for (let j = begin_hide; j < end_hide; j++) {
    //                 worksheet.getColumn(j).hidden = true;
    //             }

    //         /// copy truoc
    //           if(datas.length > 0){
    //             for(let i = 1; i <= datas.length + dept.length ; i++) {  
    //               if(i > 0){
    //                   exceljs.copyRow(startRow + i, startRow, 'c');
    //               }
    //             }
    //             }

    //         worksheet.spliceRows(startRow, 1); 
    //         let rowIdx = startRow;

    //         dept.forEach(q => {
    //             let emps= datas.filter(x => x["ORG_ID"] == q);
    //             let org_nm = Array.from( new Set(   Array.from( emps, x => x["ORG_NM"] ) ) );

    //             // master
    //             let row = worksheet.mergeCells(rowIdx,1,rowIdx,3);
    //             row = worksheet.getRow(rowIdx);
    //             row.getCell(1).alignment = { horizontal: 'let' };
    //             row.getCell(1).font  = { size: 15, bold: true};
    //             row.getCell(1).value  = org_nm[0];

    //             for (let i=4; i<=137;i++){
    //                 row.getCell(i).value  ="";
    //               }

    //             rowIdx++;  

    //             // detail    
    //             for (let i=0; i<emps.length; i++)  {
    //                 let _DetailData = emps[i];
    //                 for (let ii=1; ii<=137;ii++)
    //                 {
    //                     let _cell = exceljs.getCellByIndex(this, rowIdx, ii);
    //                     if (ii==1){
    //                         _cell.value = i+1; // so thu tu
    //                     }
    //                     if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
    //                         let value = _DetailData[`${_cell.value}`];
    //                            _cell.value = (value != "" && value !=null && !isNaN(value)) ? parseFloat(_DetailData[`${_cell.value}`]) : _DetailData[`${_cell.value}`]    ;
    //                       }
    //                 }
    //                 rowIdx++;  
    //             }

    //         });


    //     // to mau ngay chu nhat
    //          for (let ii=4; ii<begin_hide;ii++)
    //          {
    //              let _cell = exceljs.getCellByIndex(this, 10, ii);
                 
    //             if (reportHeaderSun.indexOf(_cell.value)!==-1){

    //                     let row = startRow
    //                     let _cells=exceljs.getCells(that,row++,ii,ii+3);
    //                     for(let i = 1; i <= datas.length + dept.length ; i++) {  
    //                         exceljs.addStyles (that,'cell',_cells, {
    //                             fill: {
    //                                 type: 'pattern',
    //                                 pattern:'solid',
    //                                 fgColor:{ argb:'FFF1C9'},
    //                                 bgColor:{ argb:'FFF1C9'}
    //                             }
    //                         });  
    //                         _cells=exceljs.getCells(that,row++,ii,ii+3);

    //                     }
                    
    //                 ii=ii+3;

    //              }

    //          }                      
             
                                     
    //         exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
    //     } else {
    //         that.showNotification("warning", that.$t("no_data_found"), "", 4000);
    //         return;
    //     }
    // }



    // if(report_no == "02") { //working detail custom
    //     excel = null;
    //     let exceljs =  require("@/plugins/exceljs.js");
    //     if(!!exceljs) {
    //         exceljs = exceljs.default;
    //     }
    //     await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        
    //     exceljs.setWorksheet("Sheet1");
    //     let worksheet = exceljs.worksheet();
        

    //     let startRow = 8;
    //     let _p_param = [that.selectedOrg
    //         , that.selectedWg ? that.selectedWg : 'ALL'
    //         , that.selectedNation ? that.selectedNation : 'ALL'
    //         , that.selectedSalType === 1 ? 'A' : 'R'
    //         , that.selectedPeriod
    //         , that.selectedMonth
    //         , that.selectedFromDate
    //         , that.selectedToDate
    //         , that.selectedEmpPK
    //     ];
        
    //     //const dsoComp = { type: 'grid', selpro: 'HR_RPT_1020050_COMPANY_INFO', para: [that.selectedOrg, that.selectedMonth]  };
    //     const dso = { type: 'grid', selpro: 'HR_RPT_1021051_WORK_DETAIL_KPX', para: _p_param  };
    //     //let dataComp = await that._dsoCall(dsoComp, 'select', false);
    //     let datas = await that._dsoCall(dso, 'select', false);
    //     let dept = Array.from(new Set(Array.from(datas, x => x["ORG_ID"])));

    //     if(datas && datas.length >0 ) {

    //         let startColDate = 5;
    //         let startDate = moment(String(that.selectedFromDate), "YYYYMMDD");
    //         let endDate = (moment(String(that.selectedToDate), "YYYYMMDD")).add(1, 'days');

    //         let h=1;
    //         let reportHeader = [];
    //         let reportHeaderSun =[];

    //         //header: update column name
    //         for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
    //             reportHeader["A"+ h] = d.format("D-MMM");
    //             ++h;
    //             if (d.format('ddd') =='Sun'){
    //                 reportHeaderSun.push (d.format("D-MMM"));
    //             }
    //         }

    //         let mo= that.selectedMonth;
    //         let MM = mo.substr(4,2);
    //         let YYYY = mo.substr(0, 4);

    //         let header = { ...reportHeader, MM, YYYY};
    //         exceljs.insertRange(that, "A1:AO7", header);
    //         let end_hide= startColDate + 31 ;
    //         let begin_hide= startColDate + (h-1) ;

    //         //header : hide columns date
    //         for (let j = begin_hide; j < end_hide; j++) {
    //                 worksheet.getColumn(j).hidden = true;
    //             }

            
    //         ////////////////// copy 2 dong template
            
    //         let cells1 =[ ...exceljs.getCells(that, startRow, 1, 41)];
    //         let cells2 =[...exceljs.getCells(that, startRow+1, 1, 41)];    
                
    //         let _rowCount = datas.length*2 + dept.length +1;
                
    //         for (let i = 1; i < _rowCount; i++) {
    //                 exceljs.copyRow(startRow+i, startRow, 'c');
    //             }    

    //         /////////////////////////////

    //         worksheet.spliceRows(startRow, 1); 
    //         worksheet.spliceRows(startRow+_rowCount-1, 1); 
    //         let rowIdx = startRow;

    //         const sheetModel = worksheet.model;

    //         dept.forEach(q => {
    //             let emps= datas.filter(x => x["ORG_ID"] == q);
    //             let org_nm = Array.from( new Set(   Array.from( emps, x => x["ORG_NM"] ) ) );

    //             // let cellOrg = exceljs.getCellByAddress(that, "A"+rowIdx);
    //             // cellOrg.value = org_nm[0];

    //              ///////////// master - department
    //              let row = worksheet.mergeCells(rowIdx,1,rowIdx,3);
    //              row = worksheet.getRow(rowIdx);
    //              row.getCell(1).alignment = { horizontal: 'left' };
    //              row.getCell(1).font  = { size: 15, bold: true};
    //              row.getCell(1).value  = org_nm[0];
 
    //              for (let i=4; i<=41;i++){
    //                  row.getCell(i).value  ="";
    //                }

    //             ////////////// detail - employee

    //             for(let i = 0; i< emps.length;i++){
    //                 let row1 = worksheet.getRow(rowIdx+1);
    //                 let row2 = worksheet.getRow(rowIdx+2);

    //                 let _DetailData = emps[i];

    //                 //////////// dong 1
    //                 for(let j = row1.model.min; j<= row1.model.max;j++) {
    //                     let cell = row1.getCell(j);
    //                     let _tmpCell = cells1.find(qq => qq.col== cell.col);
    //                     cell.value = _tmpCell?.value;
    //                     //cell.value = _DetailData[`${cell.value}`];
    //                     //let c= row1.getCell(9);
    //                     // c.fill = {
    //                     //     type: 'pattern',
    //                     //     pattern:'solid',
    //                     //     fgColor:{ argb:'DDDDDD'}
    //                     //     };

                        
    //                 }

    //                 worksheet.mergeCells(rowIdx+1,1,rowIdx+2,1); // column so thu tu
    //                 worksheet.mergeCells(rowIdx+1,2,rowIdx+2,2); // column full name
    //                 worksheet.mergeCells(rowIdx+1,3,rowIdx+2,3);  // column position

    //                 worksheet.mergeCells(rowIdx+1,end_hide,rowIdx+2,end_hide); // column WT
    //                 worksheet.mergeCells(rowIdx+1,end_hide+1,rowIdx+2,end_hide+1); // column OT
    //                 worksheet.mergeCells(rowIdx+1,end_hide+2,rowIdx+2,end_hide+2); // column NT
    //                 worksheet.mergeCells(rowIdx+1,end_hide+3,rowIdx+2,end_hide+3); // column HT
    //                 worksheet.mergeCells(rowIdx+1,end_hide+4,rowIdx+2,end_hide+4); // column ST
    //                 worksheet.mergeCells(rowIdx+1,end_hide+5,rowIdx+2,end_hide+5); // column SIGN
                    
                   
    //                 exceljs.insertRowData(that, rowIdx+1, _DetailData);
    //                 row1.getCell(4).value = 'IN';//column time in
                   

    //                 /////////// dong 2
    //                 for(let j = row2.model.min; j<= row2.model.max;j++) {
    //                     let cell = row2.getCell(j);
    //                     let _tmpCell = cells2.find(qq => qq.col== cell.col); 
    //                     row2.getCell(1).value = i+1;//so thu tu
    //                     cell.value = _tmpCell?.value;
    //                     //cell.value = _DetailData[`${cell.value}`];
    //                     // let c= row2.getCell(9);
    //                     // c.fill = {
    //                     //     type: 'pattern',
    //                     //     pattern:'solid',
    //                     //     fgColor:{ argb:'DDDDDD'}
    //                     //     };
    //                 }

    //                 exceljs.insertRowData(that, rowIdx+2, _DetailData);
    //                 row2.getCell(4).value = 'OUT';//column time out
                    
    //                 rowIdx+=2;
    //             }

    //             rowIdx++;

    //         });


    //     // to mau ngay chu nhat
       
    //          for (let ii=5; ii<begin_hide;ii++)
    //          {
    //              let _cell = exceljs.getCellByIndex(this, 7, ii);
    //             if (reportHeaderSun.indexOf(_cell.value)!==-1){
    //                     let row = startRow
    //                     let _cells=exceljs.getCells(that,row++,ii,ii);
                       
    //                     for(let i = 1; i < (datas.length*2) + dept.length +1 ; i++) {  
    //                         exceljs.addStyles (that,'cell',_cells, {
    //                             fill: {
    //                                 type: 'pattern',
    //                                 pattern:'solid',
    //                                 fgColor:{ argb:'FFF1C9'},
    //                                 bgColor:{ argb:'FFF1C9'}
    //                             }
    //                         });  
    //                      _cells=exceljs.getCells(that,row++,ii,ii);
    //                     }

    //              }
    //          }                      
             
                                     
    //         exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
    //     } else {
    //         that.showNotification("warning", that.$t("no_data_found"), "", 4000);
    //         return;
    //     }
    
    // }

    


    return excel;
}



export default _1021051;