<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
     <v-row no-gutters class="py-2">
        
            <v-col cols="12" lg="12" class="px-2 pb-2">
                <v-card>
                    <v-row no-gutters class="py-1 px-1 pb-2">
                        <v-col cols="4" class="px-1">
                            <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="company" v-model="selectedCompany" > </BaseSelect>
                        </v-col>
                        <v-col cols="2" class="px-1">
                            <HROrg :lstData="lstOrg" v-model="selectedOrg"></HROrg>
                        </v-col>
                        <v-col cols="2" class="px-1">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
                        </v-col>
                        <v-col cols="2" class="px-1">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" > </BaseSelect>
                        </v-col>

                    </v-row>
                  </v-card>
            </v-col>
            <v-col cols="12" lg="12" class="px-2 pb-2 pl- 4">
                <v-row no-gutters class="py-1 px-1 pb-2">
                    <v-col cols="4" class="px-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('statistic_report_1')" :lstData="setColumnList" v-model="selectedSetColumn" > </BaseSelect>
                    </v-col>
                     <v-col cols="7" class="px-1"></v-col>
                    <v-col cols="1" class="px-1">
                         <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')"   @onclick="onReport1"/> 
                         </v-row>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="12" class="px-2 pb-2">
                <v-row no-gutters class="py-1 px-1 pb-2">
                    <v-col cols="4" class="px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('statistic_report_daily')" :lstData="report2" v-model="selectedReport2"> </BaseSelect>                
                    </v-col>
                    <v-col cols="2" class="px-1">
                         <BaseDatePicker outlined default :label="$t('date_daily')" v-model="selectedDateDaily" />
                    </v-col>
                    <v-col cols="5" class="px-1"></v-col>
                    <v-col cols="1" class="px-1">
                         <v-row no-gutters>
                            <v-spacer></v-spacer>
                                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')" @onclick="onReport2"  />   
                         </v-row>
                    </v-col>
                    
                </v-row>
            </v-col>
            <v-col cols="12" lg="12" class="px-2 pb-2">
                <v-row no-gutters class="py-1 px-1 pb-2">
                    <v-col cols="4" class="px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('statistic_report_period')" :lstData="report3" v-model="selectedReport3"> </BaseSelect>                
                    </v-col>
                     <v-col cols="2" class="px-1">
                         <BaseDatePicker outlined start :label="$t('from_date')" v-model="selectedFromDatePeriod" />
                    </v-col>
                    <v-col cols="2" class="px-1">
                         <BaseDatePicker outlined default  :label="$t('to_date')" v-model="selectedToDatePeriod" />
                    </v-col>
                    <v-col cols="3" class="px-1"></v-col>
                    <v-col cols="1" class="px-1">
                         <v-row no-gutters>
                            <v-spacer></v-spacer>
                                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')" @onclick="onReport3"
                         />   
                         </v-row>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="12" class="px-2 pb-2">
                <v-row no-gutters class="py-1 px-1 pb-2">
                    <v-col cols="4" class="px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('statistic_report_monthly')" :lstData="setColumnList4" v-model="selectedSetColumn4"> </BaseSelect>                
                    </v-col>
                     <v-col cols="2" class="px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('by')" :lstData="setColumnList3" v-model="selectedSetColumn3"> </BaseSelect>                
                    </v-col>
                    <v-col cols="4">
                        <v-row no-gutters>        
                            <v-col cols="6" class="px-1" >
                                <BaseDatePicker outlined default month :label="$t('month')" v-model="selectedMonthly" />
                            </v-col>
                            <v-col cols="6" class="px-1" v-if="selectedSetColumn3 == '01'" ></v-col>
                            <v-col cols="6" class="px-1" v-else>
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('salary_period')" :lstData="salaryPeriod" v-model="selectedSalaryPeriod"> </BaseSelect>   
                            </v-col>
                        </v-row>
                    </v-col>    

                    <v-col cols="2" class="px-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton v-if="selectedSetColumn4 == 'OVER_TIME_DETAIL'" btn_type="icon" icon_type="excel" :btn_text="$t('excel_o_time_detail')"
                        @onclick="onReport5"
                            /> 
                            <BaseButton v-else btn_type="icon" icon_type="excel" :btn_text="$t('excel_w_period')"
                        @onclick="onReport4"
                            /> 
                        </v-row>  
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="12" lg="12" class="px-2 pb-2">
                <v-row no-gutters class="py-1 px-1 pb-2">
                    <v-col cols="4" class="px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('statistic_report_yearly')" :lstData="report6" v-model="selectedReport6"> </BaseSelect>                
                    </v-col>
                     <v-col cols="2" class="px-1">
                         <BaseDatePicker outlined :label="$t('from_date')" v-model="selectedYear6" year  today/>
                    </v-col>
                    <v-col cols="2" class="px-1"></v-col>
                    <v-col cols="3" class="px-1"></v-col>
                    <v-col cols="1" class="px-1">
                         <v-row no-gutters>
                            <v-spacer></v-spacer>
                                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')" @onclick="onReport6"
                         />   
                         </v-row>
                    </v-col>
                </v-row>
            </v-col>
        
     </v-row>
  </v-container>  
</template>

<script>
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import moment from "moment"
    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            HROrg,
        },

        data: () => ({
            selectedCompany:null,
           
            selectedOrg:null,
            selectedStatus: 'A',
            selectedNation: 'ALL',
            lstOrg:[], 
            orgList:[],
            nationList:[],
            statusList:[],
            educationList:[],
            ethnicList: [],
            religionList: [],
            positionList : [],
            jobList: [],
            company: [],
            workPeriodList: [],
            salaryPeriod:[],
            salaryAgeSex:[],
            statisticSalary:[],
            selectedSetColumn:'EDUCATION',
            selectedSetColumn3:'01',
            selectedSetColumn4:'WORKING_PERIOD',
            allow2Level: 'N',

            report2: [],
            report3: [],
            report6: [],
            selectedReport2: '',
            selectedReport3: '',
            selectedDateDaily:'',
            selectedFromDatePeriod:'',
            selectedToDatePeriod:'',
            selectedSalaryPeriod:'02',
            selectedMonthly:'',
            selectedYear6:'',
            selectedReport3:'',
            selectedReport6:'',
            showDate: false,
        }),

        watch:{
            selectedOrg: function(value){
                let org = this.lstOrg.find( q => q["PK"] == value);
                if(org) {
                    let company_pk = org['TCO_COMPANY_PK'];
                    if(this.dataOrgCompanyOld != company_pk) {
                        this.dataOrgCompanyOld = company_pk;
                        this.prepareCommonData();
                    }
                }
            },

        },

        created() {
            this.prepareCommonData();
            this.reportjs = require("./js/1211300.js");
            if(!!this.reportjs) {
                Object.assign(this, this.reportjs.default);
            }
        },

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight*2/3 < 400 ? 400 : this.windowHeight*2/3; },
            limitHeight2() { return this.windowHeight*2/3 + 100 < 500 ? 500 : this.windowHeight*2/3 + 100; },
            setColumnList(){
                return [  
                { CODE: 'EDUCATION', NAME: this.$t('education') },
                { CODE: 'ETHNIC', NAME: this.$t('ethnic') },
                { CODE: 'RELIGION', NAME: this.$t('religion') },
                { CODE: 'JOB', NAME: this.$t('job') },
                { CODE: 'POSITION', NAME: this.$t('position') },
                ]
            },
            setColumnList3(){
                return [  
                { CODE: '01', NAME: this.$t('month') },
                { CODE: '02', NAME: this.$t('period') },
                ]
            },
            setColumnList4(){
                return [  
                { CODE: 'WORKING_PERIOD', NAME: this.$t('working_period') },
                { CODE: 'SALARY_STATISTIC', NAME: this.$t('salary_statistic') },
                { CODE: 'AGE', NAME: this.$t('age') },
                { CODE: 'OVER_TIME_DETAIL', NAME: this.$t('over_time_detail') },
                ]
            },
        },

        methods: { 
            async prepareCommonData(){
                this.company = await this._getCompanyByUser(this.user.PK);
                this.lstOrg = await this._getOrgByUser(this.user.PK);
                this.report2 = await this._getReportList('1211300','D_Active_Em', this.selectedCompany);
                this.report3 = await this._getReportList('1211300','Period', this.selectedCompany);
                this.report6 = await this._getReportList('1211300','Year', this.selectedCompany);
                let parentCodes = [
                        "HR0009","HR0022", "HR0011", "HR0015", "HR0016", "HR0010", "HR0008", "HR0134", "HR0030","HR0135","HR0133"
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
                this.nationList = listCommonCode[0];
                this.statusList = listCommonCode[1];
                this.educationList = listCommonCode[2];
                this.ethnicList = listCommonCode[3];
                this.religionList = listCommonCode[4];
                this.jobList = listCommonCode[5];
                this.positionList = listCommonCode[6];
                this.workPeriodList= listCommonCode[7];
                this.salaryPeriod= listCommonCode[8];
                this.salaryAgeSex= listCommonCode[9];
                this.statisticSalary= listCommonCode[10];
                this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
            
            },
            async onReport1(){
                this.isPrinting = true;
                let pa= [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus,  this.user.PK]
                await this.print(this, pa);
                this.isPrinting = true;
            },
             async onReport2(){
                this.isPrinting = true;
                let reportInfo = this.report2.find( q => q["CODE"] == this.selectedReport2);
                let p_param = [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus, this.selectedDateDaily]
                await this.print1(this, reportInfo, p_param);
            },
             async onReport3(){
                this.isPrinting = true;
                let reportInfo = this.report3.find( q => q["CODE"] == this.selectedReport2);
                let p_param = [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus, this.selectedFromDatePeriod, this.selectedToDatePeriod]
                await this.print2(this, reportInfo, p_param);
            },
            async onReport4(){
                let p_param = [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus, this.selectedMonthly, this.selectedSetColumn3, this.selectedSalaryPeriod]
                let report_path = "report/12/11/1211300_statistics_monthly.xlsx";
                let reportHeader = {};
                let excel = [];
                var today = new Date();
                let header123 =[];
                let headerRows =["Organization ","Total Employee",];

                reportHeader={
                    NAME_RP: this.selectedSetColumn4,
                    USER_NAME: this.user.USER_NAME,
                    REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear(),
                };
                switch (this.selectedSetColumn4) {
                    case "AGE":
                        header123 = []
                         headerRows =["Organization ","Total Employee",]
                        let b = this.salaryAgeSex;
                        for (let i = 0; i < b.length; i++) {
                            headerRows.push(this.salaryAgeSex[i].NAME)
                            
                        }
                        headerRows.push("Total")
                        header123.push(headerRows)
                        excel = [
                        {
                            sheet: 1,
                            insertRange: [
                                    { range: "A1:C4", data: reportHeader },//header
                            ],
                            insertHeader: [
                                {
                                    startRow: 5,
                                    column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                    merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                    data: header123,
                                },
                            ],
                            insertRows: [
                                {
                                startRow: 6,
                                by: "index",
                                column: "A", 
                                proc: "HR_RPT_1211300_SALARY_AGE_SEX",
                                params: p_param,
                                },
                                
                            ],
                        },
                        ];
                    break;              
                    case "WORKING_PERIOD":
                        let v = this.workPeriodList;
                        for (let i = 0; i < v.length; i++) {
                            headerRows.push(this.workPeriodList[i].NAME)
                            
                        }
                        headerRows.push("Total")
                        header123.push(headerRows)
                        excel = [
                        {
                            sheet: 1,
                            insertRange: [
                                    { range: "A1:C4", data: reportHeader },//header
                            ],
                            insertHeader: [
                                {
                                    startRow: 5,
                                    column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                    merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                    data: header123,
                                },
                            ],
                            insertRows: [
                                {
                                startRow: 6,
                                by: "index",
                                column: "A", 
                                proc: "HR_RPT_1211300_WORKING_PERIOD",
                                params: p_param,
                                },
                                
                            ],
                        },
                        ];
                    break;
                    case "SALARY_STATISTIC":
                        let n = this.statisticSalary;

                        for (let i = 0; i < n.length; i++) {
                            headerRows.push(this.statisticSalary[i].VAL1)
                            
                        }
                        headerRows.push("Total")
                        header123.push(headerRows)
                        excel = [
                        {
                            sheet: 1,
                            insertRange: [
                                    { range: "A1:C4", data: reportHeader },//header
                            ],
                            insertHeader: [
                                {
                                    startRow: 5,
                                    column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                    merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                    data: header123,
                                },
                            ],
                            insertRows: [
                                {
                                startRow: 6,
                                by: "index",
                                column: "A", 
                                proc: "HR_RPT_1211300_STAT_SALARY",
                                params: p_param,
                                },
                                
                            ],
                        },
                        ];
                    break;
                    
                    default:
                    break;
                }
                const res = await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: { template: report_path, excel: JSON.stringify(excel) },
                });

                let file_nm =
                    "1211300_statistics_monthly" + "_" + this.user.USER_ID + ".xlsx";
                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, file_nm);
                } else {
                    this.showNotification(
                    "danger",
                    this.$t("fail_to_export_report"),
                    "",
                    4000
                    );
                }
                return excel;
            },
            async onReport5(){
                let p_param = [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus, this.selectedMonthly, this.selectedSetColumn3, this.selectedSalaryPeriod]
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
                await exceljs.createWorkbook(this, "report/12/11/1211300_Overtime_Detail.xlsx");
                const dso = {
                    type: 'list',
                    selpro: 'HR_RPT_1211300_OVERTIME_DETAIL',
                    para: [...p_param]
                };
 
                let _datas = await this._dsoCall(dso, 'select', false);
                _datas["DIV_NM"] = this.user.DIV_NM;
                let startRow = 9;
                let startHeader = 4;
                let _workbook =  exceljs.workbook();
                let _worksheet = exceljs.worksheet();
                
                let groupODetail = Array.from( new Set(   Array.from( _datas, x => x["DIV_NM"] )   ) );
                let groupDeptName = Array.from( new Set(   Array.from( _datas, x => x["DEPT_NM"] )    ) );
                if(_datas.length > 0){
                     for(let i = 1; i <= _datas.length+ groupODetail.length + groupDeptName.length + 1; i++) {
                        if(i > 0){
                            exceljs.copyRow(startRow + i, startRow, 'c');
                        }

                     }
                }
                console.log("rowinsert",_datas.length+ groupODetail.length + groupDeptName.length + 1);
                _worksheet.spliceRows(startRow, 1);
                //SET HEADER
                let row1Header = _worksheet.getRow(startHeader);
                row1Header.getCell(1).font  = { size: 16, bold: true};
                row1Header.getCell(1).value  = 'THỐNG KÊ CHI TIẾT NGOÀI GIỜ CỦA THÁNG '+ this.selectedMonthly + ' OVERTIME CALCULATION IN' + moment(this.selectedMonthly, 'YYYYMM');
                // Set DATA
                let sumTotal={};
                let rowIdx = startRow;
                for (let i = 0; i < groupODetail.length; i++) {
                    let row = _worksheet.mergeCells(rowIdx,1,rowIdx,17);

                    let row1 = _worksheet.getRow(rowIdx);
                    row1.getCell(1).alignment = { horizontal: 'left' };
                    row1.getCell(1).font  = { size: 13, bold: true};
                    rowIdx++;
                    let DivDatas = _datas.filter( q => q["DIV_NM"] == groupODetail[i]);
	                let groupDept = Array.from( new Set(   Array.from( DivDatas, x => x["DEPT_NM"] )    ) );
                    row1.getCell(1).value  = groupODetail[i];
                    
                    for (let over_time = 0; over_time < groupDept.length; over_time++) {
                        let deptDatas = DivDatas.filter( q => q["DEPT_NM"] == groupDept[over_time]);
                        let sum ={};
                        for (let index = 0; index < deptDatas.length; index++) {
                             //let row2 = _worksheet.getRow(startRow);
                             let _DetailData = deptDatas[index];
                             // Set cell
                            for(let _j = 1; _j <= 17; _j++ ) {
                                let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                                if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                                  try {
                                    if(!sum.hasOwnProperty(_cell.value)) {
                                        sum[_cell.value] = 0;
                                    }
                                    if(!sumTotal.hasOwnProperty(_cell.value)) {
                                        sumTotal[_cell.value] = 0;
                                    }
                                    sum[_cell.value]+=_DetailData[`${_cell.value}`];
                                    sumTotal[_cell.value]+=_DetailData[`${_cell.value}`];

                                    _cell.value = _DetailData[`${_cell.value}`];
                                    
                                  } catch(e) {
                                    console.log(e.message);
                                  }
                                }
                            }
                            rowIdx++;
                        }  
                        let row3 = _worksheet.getRow(rowIdx);
                        _worksheet.mergeCells(rowIdx,1,rowIdx,5);
                        row3.getCell(1).font  = { size: 13, bold: true};
                        row3.getCell(1).value = " TOTAL " +  groupDept[over_time];
                        for(let _j = 6; _j <= 16; _j++ ) {
                            let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                            console.log(_cell.value);
                            try {
                                _cell.value = sum[`${_cell.value}`];
                            } catch(e) {
                                console.log(e.message);
                            }
                        }


                        rowIdx++;
                    }


                    
                 

                }   
                  let row2 = _worksheet.getRow(rowIdx);
                _worksheet.mergeCells(rowIdx,1,rowIdx,5);  
                row2.getCell(1).font  = { size: 13, bold: true};
                row2.getCell(1).value = " TOTAL " +  _datas.length + " EMPLOYEE ";     
                for(let _j = 6; _j <= 16; _j++ ) {
                            let _cell = exceljs.getCellByIndex(this, rowIdx, _j);
                            console.log(_cell.value);
                            try {
                                _cell.value = sumTotal[`${_cell.value}`];
                            } catch(e) {
                                console.log(e.message);
                            }
                        }
                await exceljs.dowloadWorkbook(this, "1211300_OVERTIME_DETAIL_"+ this.user.USER_ID+".xlsx");

            },   
            async onReport6(){
                this.isPrinting = true;
                let reportInfo = this.report6.find( q => q["CODE"] == this.selectedReport6);
                let p_param = [this.selectedCompany,this.selectedOrg,this.selectedNation, this.selectedStatus, this.selectedYear6]
                await this.print6(this, reportInfo, p_param);
                //
            },    
        }

    }

</script>
<style scoped>
    div[null] :deep() div.v-input__slot {
        background-color: white !important;
    }
    div[readonly="readonly"] :deep() div.v-input__slot {
        background-color: white !important;
    }
</style>
