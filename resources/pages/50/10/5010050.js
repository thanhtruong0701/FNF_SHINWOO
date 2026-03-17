
let _5010050 = {
  print: async (that, reportInfo, selecteds) => {
    let selectedEmps = selecteds ? selecteds.join(',') : '';
    let p_param = [selectedEmps];
    let excel = [];
    let doc = {};
    let hiddenCols = [];
    let report_no = reportInfo["CODE"];
    let report_path = reportInfo.REPORT_PATH;
    let report_extension = reportInfo.EXTENSION;
    let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;

    switch (report_no) {
      case "01": {
        excel = [
          {
            sheet: 1,
            // insertRange: [{ range: "A2:I42", proc: "HR_RPT_5010050_EMP_RPT_HOL" ,params: [that.selectedCompany,that.selectedOrg]}],
            insertRange2: [
              {
                range: "A1:I48", pageBreak: true
                , proc: "hr_sel_5010050_grid_manage2", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT", "BIRTH_DT"]
              },//header
            ],
            hideColumns: hiddenCols
          },
        ];
        break;
      }
      case '02': {
        doc = {
          KEY: "THR_EMP_PK",
          proc: "hr_rpt_5010050_emp_record",
          params: p_param,
          details: {
            EXP: { proc: "HR_RPT_5010050_EMP_RECORD_EXP", params: p_param, },
            FAMILY: { proc: "HR_RPT_5010050_EMP_RECORD_FAM", params: p_param, },
          }
        };
        break;
      }
      default:
        await printforCompany(that, reportInfo, selecteds);
        return;
        break;

    }

    that.isProcessing = true;

    if (!report_path) {
      that.showNotification("danger", that.$t("please_select_report"), "", 4000);
      return;
    }

    that.isProcessing = true;

    let res = null;
    if (report_extension === ".xlsx") {
      res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
    } else {
      res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, doc: JSON.stringify(doc), reporttype: "word" } });
    }

    if (res && res.size > 0) {
      that._ExcelSaveAs(res, report_name);
    } else {
      that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
    }

    that.isProcessing = false;

    that.isProcessing = false;
  }
};

let printforCompany = async (that, reportInfo, selecteds) => {
  let companys = await that._getCompany();
  let company = companys.find(x => x["PK"] === that.selectedCompany);

  if (company["PARTNER_ID"] == "GHS") {
    await printGHS(that, reportInfo, selecteds);
  }

};

let printGHS = async (that, reportInfo, selecteds) => {
  that.isProcessing = true;

  try {
    let selectedEmps = selecteds ? selecteds.join(',') : '';
    if (reportInfo.CODE == '10') {
      //employee doc
      let exceljs = require("@/plugins/exceljs.js");
      if (!!exceljs) {
        exceljs = exceljs.default;
      }
      exceljs.setColumnType("image", ["COMP_IMAGE"]);

      await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
      let worksheet = exceljs.worksheet();

      const dso = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_FORM_GHS',
        para: [selectedEmps]
      };

      const dsoFamily = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_FAMILY',
        para: [selectedEmps]
      };

      const dsoEdu = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_EDU',
        para: [selectedEmps]
      };

      const dsoTraining = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_Training',
        para: [selectedEmps]
      };

      const dsoLanguage = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_Language',
        para: [selectedEmps]
      };

      const dsoExp = {
        type: 'grid',
        selpro: 'HR_RPT_5010050_EMP_Exp',
        para: [selectedEmps]
      };


      let datas = await that._dsoCall(dso, 'select', false);
      let dataFamilys = await that._dsoCall(dsoFamily, 'select', false);
      let dataEdus = await that._dsoCall(dsoEdu, 'select', false);
      let dataTrainings = await that._dsoCall(dsoTraining, 'select', false);
      let dataLanguages = await that._dsoCall(dsoLanguage, 'select', false);
      let dataExps = await that._dsoCall(dsoExp, 'select', false);

      let rowCount = 80;

      exceljs.insertRange2(that, `A1:P${rowCount}`, datas);

      for (let i = 0; i < datas.length; i++) {
        let emp = datas[i];
        //========================================================================
        //for family 
        let rowFather = 28;
        let rowMother = 29;
        let rowSiblings = 30; let maxSiblings = 3;
        let rowSpouse = 33;
        let rowChildrens = 34; let maxChildrens = 3;

        let father = dataFamilys.find(q => q.THR_EMP_PK == emp.THR_EMP_PK && q.RELATION == 'FATHER');
        let mother = dataFamilys.find(q => q.THR_EMP_PK == emp.THR_EMP_PK && q.RELATION == 'MOTHER');
        let spouse = dataFamilys.find(q => q.THR_EMP_PK == emp.THR_EMP_PK && q.RELATION == 'SPOUSE');
        let siblings = dataFamilys.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK && q.RELATION == 'SIBLINGS');
        let childrens = dataFamilys.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK && q.RELATION == 'CHILDREN');

        let insertRelation = (data, rowIndex) => {
          exceljs.getCellByAddress(that, `C${rowIndex}`).value = data.FULL_NAME;
          exceljs.getCellByAddress(that, `G${rowIndex}`).value = data.AGE;
          exceljs.getCellByAddress(that, `J${rowIndex}`).value = data.JOB;
        };

        if (father) {
          insertRelation(father, rowFather + rowCount * i);
        }

        if (mother) {
          insertRelation(mother, rowMother + rowCount * i);
        }

        if (spouse) {
          insertRelation(spouse, rowSpouse + rowCount * i);
        }

        if (siblings && siblings.length > 0) {
          siblings = siblings.slice(0, maxSiblings);
          for (let j = 0; j < siblings.length; j++) {
            insertRelation(siblings[j], rowSiblings + j + rowCount * i);
          }
        }

        if (childrens && childrens.length > 0) {
          childrens = childrens.slice(0, maxChildrens);
          for (let j = 0; j < childrens.length; j++) {
            insertRelation(childrens[j], rowChildrens + j + rowCount * i);
          }
        }
        //========================================================================

        //========================================================================
        //FOR EDU
        let rowEdu = 39;
        let maxEdu = 2;
        let edus = dataEdus.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK);
        let insertEdu = (data, rowIndex) => {
          exceljs.getCellByAddress(that, `A${rowIndex}`).value = data.E_NAME;
          exceljs.getCellByAddress(that, `D${rowIndex}`).value = data.EDU_TYPE;
          exceljs.getCellByAddress(that, `G${rowIndex}`).value = data.MAJOR;
          exceljs.getCellByAddress(that, `L${rowIndex}`).value = data.END_DT;
        };
        if (edus && edus.length > 0) {
          edus = edus.slice(0, maxEdu);

          for (let j = 0; j < edus.length; j++) {
            insertEdu(edus[j], rowEdu + j + rowCount * i);
          }
        }

        //========================================================================

        //========================================================================
        //FOR training
        let rowTraining = 43;
        let maxTraining = 3;
        let Trainings = dataTrainings.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK);
        let insertTraining = (data, rowIndex) => {
          exceljs.getCellByAddress(that, `A${rowIndex}`).value = data.COURSE_NM;
          exceljs.getCellByAddress(that, `D${rowIndex}`).value = data.CONDUCTED_BY;
          exceljs.getCellByAddress(that, `G${rowIndex}`).value = data.DURATION;
          exceljs.getCellByAddress(that, `L${rowIndex}`).value = data.ISSUE_DT;
        };

        if (Trainings && Trainings.length > 0) {
          Trainings = Trainings.slice(0, maxTraining);

          for (let j = 0; j < Trainings.length; j++) {
            insertTraining(Trainings[j], rowTraining + j + rowCount * i);
          }
        }

        //========================================================================

        //========================================================================
        //FOR Language
        let rowLanguage = 48;
        let maxLanguage = 3;
        let Languages = dataLanguages.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK);
        let insertLanguage = (data, rowIndex) => {
          exceljs.getCellByAddress(that, `A${rowIndex}`).value = data.LANGUAGE_NAME;
          exceljs.getCellByAddress(that, `D${rowIndex}`).value = data.LISTEN;
          exceljs.getCellByAddress(that, `F${rowIndex}`).value = data.SPEAK;
          exceljs.getCellByAddress(that, `H${rowIndex}`).value = data.READ;
          exceljs.getCellByAddress(that, `L${rowIndex}`).value = data.WRITE;
        };

        if (Languages && Languages.length > 0) {
          Languages = Languages.slice(0, maxLanguage);

          for (let j = 0; j < Languages.length; j++) {
            insertLanguage(Languages[j], rowLanguage + j + rowCount * i);
          }
        }

        //========================================================================


        //========================================================================
        //FOR Exp
        let rowExp = 55;
        let maxExp = 3;
        let Exps = dataExps.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK);
        let insertExp = (data, rowIndex, idx) => {
          exceljs.getCellByAddress(that, `A${rowIndex}`).value = `${idx}) ${data.TIME}`;
          exceljs.getCellByAddress(that, `C${rowIndex}`).value = data.COM_NM;
          exceljs.getCellByAddress(that, `F${rowIndex}`).value = data.POSITION;
          exceljs.getCellByAddress(that, `G${rowIndex}`).value = data.REASON_LEFT;
          exceljs.getCellByAddress(that, `I${rowIndex}`).value = data.REF_PERSON_FOR_CHECK;
          exceljs.getCellByAddress(that, `L${rowIndex}`).value = data.TEL;

          exceljs.getCellByAddress(that, `F${rowIndex + 1}`).value = data.DUTIES;
        };

        if (Exps && Exps.length > 0) {
          Exps = Exps.slice(0, maxExp);

          for (let j = 0; j < Exps.length; j++) {
            insertExp(Exps[j], rowExp + (j * 2) + rowCount * i, j + 1);
          }
        }

        //========================================================================

      }



      await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");

    }
  }
  catch (e) { console.log(e.message) }
  finally {
    that.isProcessing = false;
  }

};

export default _5010050;
