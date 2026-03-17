import moment from "moment";
let _1031080 = {
    print: async (that, reportInfo) => {
        let companyList = await that._getCompany();
        let company = companyList.find(x => x["PK"] == that.user.TCO_COMPANY_PK);

        if(reportInfo.TAB == "EXPAND") {
            //xu ly cho cty rieng
            if(company["PARTNER_ID"] == "GHS") {
                await printGHS(that, reportInfo);
            }
        } else {

            if(reportInfo.CODE == "11") {
                await printStandardPayslip(that, reportInfo);
            }

            if(reportInfo.CODE == "12") {
                await printStandardSalaryEvent(that, reportInfo);
            }

            if(reportInfo.CODE == "13") {
                await printStandardIncomeDetail(that, reportInfo);
            }

            if(reportInfo.CODE == "21") {
                await printStandardWorkingDetail(that, reportInfo);
            }

            if(reportInfo.CODE == "22") {
                await printStandardAnnualLeave(that, reportInfo);
            }
        }

    }
}

let printStandardPayslip = async(that, reportInfo) => {
    
}

let printStandardSalaryEvent = async(that, reportInfo) => {

}

let printStandardIncomeDetail = async(that, reportInfo) => {

}

let printStandardWorkingDetail = async(that, reportInfo) => {
    let exceljs =  require("@/plugins/exceljs.js");
    if(!!exceljs) {
        exceljs = exceljs.default;
    }
    await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
    let worksheet = exceljs.worksheet();

    let p_param = [that.selectedMonth, that.user.THR_ABEMP_PK]; 

    const dsoMaster = {
        type: 'grid',
        selpro: 'HR_RPT_1031080_INDIVIDUAL_SHEET_M',
        para: p_param
    };

    const dsoDetail = {
        type: 'grid',
        selpro: 'HR_RPT_1031080_INDIVIDUAL_SHEET_D',
        para: p_param
    };

    let dataMaster = await that._dsoCall(dsoMaster, 'select', false);
    let dataDetail = await that._dsoCall(dsoDetail, 'select', false);

    if (dataDetail && dataDetail.length > 0) {
        let _startRow = 1;
        let _startCol = 1; // col A
        let _endRow = 51;
        let _endCol = 17 //col R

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

let printStandardAnnualLeave = async(that, reportInfo) => {
    let p_param = [that.selectedMonth, that.user.THR_ABEMP_PK]; 
    var today = new Date();
    let reportHeader = {
        USER_NAME: that.user.USER_NAME,
        MONTH: moment(that.selectedMonth, "YYYYMM").format("MM/YYYY"),
        REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
    };
    let excel = [
        {
            sheet: 1,
            insertRange: [ { range: "A1:AC3", data: reportHeader } ],
            insertRows: [
                {
                    startRow: 7 , proc: "HR_RPT_1031080_ALE" , params: p_param , dateColumns: ["JOIN_DT"] , stringColumns: ["EMP_ID"],
                }
            ],
        },
    ];

    const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template:  reportInfo.REPORT_PATH, excel: JSON.stringify(excel) } });

    if (res && res.size > 0) {
        that._ExcelSaveAs(res, reportInfo.NAME+".xlsx");
    } else {
        that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
    }

}
//================================================================
// GLOBAL HANSOLL (GHS)
//================================================================
let printGHS = async(that, reportInfo) => {
    if(reportInfo.CODE == "11") {
        await printPayslipGHS(that, reportInfo);
    }
}

let printPayslipGHS = async(that, reportInfo) => {
    let exceljs =  require("@/plugins/exceljs.js");
    if(!!exceljs) {
        exceljs = exceljs.default;
    }
    
    const dso = {
        type: 'grid',
        selpro: 'HR_RPT_1030080_PAYSLIP_GHS_NOCACHE',
        para: [that.selectedMonth, that.user.THR_ABEMP_PK]
    };

    let data = await that._dsoCall(dso, 'select', false);

    if(!data || data.length <= 0) {
        that.showNotification("warning", that.$t("no_data_found"), "", 2000);
        return;
    }

    await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
    let worksheet = exceljs.worksheet();
    exceljs.setColumnType("image", ["LOGO"]);
    exceljs.insertRange(that, "A1:H39", data[0]);

    //download file excel sau khi xu ly xong
    await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
}

//END GLOBAL HANSOLL (GHS)
//================================================================




export default _1031080; 