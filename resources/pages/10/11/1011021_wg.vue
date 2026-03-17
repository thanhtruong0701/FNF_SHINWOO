<template>
    <v-container fluid class="px-0 pt-0">

        <BaseTabs>
            <BaseTab :name="$t('employee')" :eager="false">
                <v-row align="center" class="px-2">
                    <hr-basic-filter :records="rowNum" :buttons="button1"
                                     @onsearch="onSearch" @onsave="onSave"
                                     :reports="report1" @onReport="onReport1"
                                     :isProcess="isProcessing"
                                     @orgchanged="orgchanged"></hr-basic-filter>
                </v-row>

                <v-row align="center" no-gutters class="pt-2">
                    <BaseGridView ref='idGrid'
                                  :editable="true" :multiselect='true' :headertype="1"
                                  :height="limitHeight"
                                  :header="header1"
                                  @cellDblClick="openGridDialog"
                                  :id="'idGrid'" :customTables="['THR_EMPLOYEE']" :menu_cd="'1011021'"
                                  allow-save-custom></BaseGridView>
                </v-row>
            </BaseTab>
            <!--<BaseTab :name="$t('insurance')" :eager="false">
                <v-row align="center" class="px-2">
                    <hr-basic-filter :records="rowNum2" :buttons="button2"
                                     @onsearch="onSearch2" @onsave="onSave2"
                                     :isProcess="isProcessing" :reports="report2" @onReport="onReport2"
                                     @orgchanged="orgchanged2"></hr-basic-filter>
                </v-row>

                <v-row align="center" no-gutters class="pt-2">
                    <v-col cols="12">
                        <BaseGridView ref='idGrid2' :headertype="1"
                                      :editable="true" :multiselect='true'
                                      :height="limitHeight"
                                      :header="header2" @rownum="setRowNum2"
                                      :id="'idGrid2'" :customTables="['THR_EMPLOYEE']" :menu_cd="'1011021'"
                                      allow-save-custom></BaseGridView>
                    </v-col>
                </v-row>
            </BaseTab>-->
        </BaseTabs>

        <cost-center-dialog ref='costcenterdialog' :companyPK="dataOrgCompany" @returnData='callbackGridDialog'></cost-center-dialog>
    </v-container>
</template>






<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';

    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import CostCenter from '@/components/dialog/CostCenterDialog';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'common-code-dialog': commonDialog,
            'cost-center-dialog': CostCenter,
        },

        data: () => ({

            selectedTab: 'tab1',

            button1: ['search', 'save'],
            button2: ['search', 'save'],

            employeeDialog: false,
            commonCodeDialog: false,

            relationList: [],//HR0024
            header1: [],
            rowNum: 0,
            header2: [],
            rowNum2: 0,
            selectedCompany: '',
            dataOrgCompany: null,
            dataOrgCompany2: null,
            workingDataRow: -1,
            parentCode: '',

            //tab1===========
            allowanceList: [],
            lstOrg: [],
            wgList: [],
            wgList2: [],
            lstEmpStatus: [],
            lstResignType: [],
            lstEmpType: [],
            lstJobType: [],
            lstPosType: [],
            birthPlaceList: [],
            genderList: [],
            marriedList: [],
            placeIDList: [],
            nationList: [],
            eduList: [],
            ethnicList: [],
            religList: [],
            nativeCountryList: [],
            salPeriodList: [],
            salTypeList: [],
            payTypeList: [],
            moneyKindList: [],
            bankTypeList: [],
            bankBranchList: [],
            costgroupList: [],
            costkindList: [],
            probList: [],
            contractList: [],
            sexList: [],

            report1: [],
            report2: [],

            //TAB2============
            lstSocialPlace: [],
            lstHealthPlace: [],
            lstSocialBook: [],


            salary_security: 'N',
            accessList: [],

            dsoManage: {
                type: 'grid',
                selpro: 'hr_sel_1011021_grid_manage_wg',
                updpro: 'hr_upd_1011021_grid_manage_wg',
                elname: [
                    "_rowstatus", "PK", "TCO_ORG_PK", "THR_WG_PK", "ID_NUM", "FULL_NAME", "JOIN_DT", "LEFT_DT", "RESIGN_TYPE",
                    "EMPLOYEE_TYPE", "JOB_TYPE", "POS_TYPE", "PERMANENT_ADDR", "PRESENT_ADDR", "NATION", "TEL", "EMAIL", "BIRTH_DT",
                    "PLACE_BIRTH", "MARRIED_YN", "PERSON_ID", "ISSUE_DT", "PLACE_PER_ID", "NATIVE_COUNTRY ", "EDU_TYPE", "ETHNIC_TYPE", "RELIG_TYPE",
                    "PASS_PORT_NO", "PASS_PORT_DT", "PAY_TYPE", "BANK_TYPE", "BANK_BRANCH", "ACCOUNT", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "UNION_YN", "UNION_DATE",
                    "PIT_TAX_NO", "REMARK", "SALARY_YN", "OT_YN", "SAL_PERIOD", "SALARY_TYPE", "SEX","ACCESS_GROUP"
                ],
                requirecol: [
                    'FULL_NAME'
                ]
            },
            dsoInsurance: {
                type: 'grid',
                selpro: 'hr_sel_1011021_grid_insurance',
                updpro: 'hr_upd_1011021_grid_insurance',
                elname: [
                    "_rowstatus", "PK", "SOCIAL_YN", "SOCIAL_NO_OLD", "SOCIAL_NO", "SOCIAL_DT", "SOCIAL_PLACE",
                    "HEALTH_YN", "HEALTH_NO", "HEALTH_DT", "HEALTH_PLACE", "UNEMP_YN", "UNEMP_DT",
                    "SOCIAL_BOOK", "INSURANCE_SAL", "BOOK_SUBMIT_DT", "BOOK_RETURN_DT", "MONTH_INS", "NOTE_INS_01", "NOTE_INS_02"
                ]
            },

            tab: "tab-1"

        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 310 },

        },

        created() {
            this.prepareCommonData();
        },



        methods: {

            async prepareCommonData() {
                this.lstOrg = await this._getOrgByUser(this.user.PK);


                this.salary_security = await this._getSalarySecurity(this.user.PK);




                await this.getDynamicData();
                await this.getDynamicData2();
                this.createHeader();
                this.createHeader2();
            },

            async getDynamicData() {
                this.wgList = await this._getWorkGroup(this.dataOrgCompany);
                this.report1 = await this._getReportList('1011021', 'EMPLOYEE', this.dataOrgCompany);

                let parentCodes = [
                    "HR0019", "HR0024", "HR0022", "HR0004", "HR0017", "HR0010", "HR0008"
                    , "HR0021", "HR0007", "HR0252", "HR0014", "HR0009", "HR0011", "HR0015"
                    , "HR0016", "HR0021", "HR0030", "HR0056", "HR0023", "HR0040", "HR0020"

                ];

                let parentCodes2 = [
                    "HR0116", "HR0092", "HR0093", "HR0002", "HR0001", "HR0013", "HR0012"
                    , "HR0175", 'HR0007'
                ];


                let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany);
                let listCommonCode2 = await this._getCommonCode2(parentCodes2, this.dataOrgCompany);


                this.allowanceList = listCommonCode[0];
                this.relationList = listCommonCode[1];
                this.lstEmpStatus = listCommonCode[2];
                this.lstResignType = listCommonCode[3];
                this.lstEmpType = listCommonCode[4];
                this.lstJobType = listCommonCode[5];
                this.lstPosType = listCommonCode[6];

                this.birthPlaceList = listCommonCode[7];
                this.genderList = listCommonCode[8];
                this.marriedList = listCommonCode[9];
                this.placeIDList = listCommonCode[10];
                this.nationList = listCommonCode[11];
                this.eduList = listCommonCode[12];
                this.ethnicList = listCommonCode[13];

                this.religList = listCommonCode[14];
                this.nativeCountryList = listCommonCode[15];
                this.salPeriodList = listCommonCode[16];
                this.salTypeList = listCommonCode[17];
                this.payTypeList = listCommonCode[18];
                this.moneyKindList = listCommonCode[19];
                this.bankTypeList = listCommonCode[20];

                this.bankBranchList = listCommonCode2[0];
                this.costgroupList = listCommonCode2[1];
                this.costkindList = listCommonCode2[2];
                this.probList = listCommonCode2[3];
                this.contractList = listCommonCode2[4];
                this.sexList = listCommonCode2[8];
                this.sexList.push({ CODE: ' ', NAME: this.$t("other") })

                const accessTimeCodeList = await this._dsoCall({ type: "list", selpro: "vs_sel_1110040_gat_list" }, "select", false);
                this.accessList = [...accessTimeCodeList];
                this.accessList = [...accessTimeCodeList];
                this.accessList.unshift({ CODE: "", NAME: this.$t('none') });
            },

            async getDynamicData2() {
                this.wgList2 = await this._getWorkGroup(this.dataOrgCompany2);
                this.report2 = await this._getReportList('1011021', 'INSURANCE', this.dataOrgCompany2);

                let parentCodes2 = [
                    "HR0116", "HR0092", "HR0093", "HR0002", "HR0001", "HR0013", "HR0012"
                    , "HR0175", 'HR0007'
                ];


                let listCommonCode2 = await this._getCommonCode2(parentCodes2, this.dataOrgCompany2);

                //tab2 list:
                this.lstSocialPlace = listCommonCode2[5];
                this.lstHealthPlace = listCommonCode2[6];
                this.lstSocialBook = listCommonCode2[7];
            },

            async createHeader() {


                let maritals = [
                    { CODE: "N", NAME: this.$t("single") },
                    { CODE: "Y", NAME: this.$t("married") },
                    { CODE: "D", NAME: this.$t("divorced") },
                ]

                this.header1 = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg } },
                    { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList } },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" },
                    { title: ("id_num"), field: "ID_NUM", editable: true, type: "" },
                    { title: ("full_name"), field: "FULL_NAME", editable: true, type: "" },
                    { title: ("ori_access_group"), field: "ACCESS_GROUP", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.accessList } },
                    { title: ("sex"), field: "SEX", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.sexList } },
                    { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstEmpStatus } },
                    { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("resign_type"), field: "RESIGN_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstResignType } },
                    { title: ("employee_type"), field: "EMPLOYEE_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstEmpType } },
                    { title: ("job_type"), field: "JOB_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstJobType } },
                    { title: ("pos_type"), field: "POS_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstPosType } },
                    { title: ("permanent_addr"), field: "PERMANENT_ADDR", editable: true, type: "" },
                    { title: ("present_addr"), field: "PRESENT_ADDR", editable: true, type: "" },
                    { title: ("nation"), field: "NATION", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.nationList } },
                    { title: ("tel"), field: "TEL", editable: true, type: "" },
                    { title: ("email"), field: "EMAIL", editable: true, type: "" },
                    { title: ("birth_dt"), field: "BIRTH_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("place_birth"), field: "PLACE_BIRTH", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.birthPlaceList } },
                    { title: ("married_yn"), field: "MARRIED_YN", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: maritals } },
                    { title: ("person_id"), field: "PERSON_ID", editable: true, type: "" },
                    { title: ("issue_dt"), field: "ISSUE_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("place_per_id"), field: "PLACE_PER_ID", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.placeIDList } },
                    { title: ("native_country"), field: "NATIVE_COUNTRY", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.nativeCountryList } },
                    { title: ("edu_type"), field: "EDU_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.eduList } },
                    { title: ("ethnic_type"), field: "ETHNIC_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.ethnicList } },
                    { title: ("relig_type"), field: "RELIG_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.religList } },
                    { title: ("pass_port_no"), field: "PASS_PORT_NO", editable: true, type: "" },
                    { title: ("pass_port_dt"), field: "PASS_PORT_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("prob_type"), field: "PROB_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.probList } },
                    { title: ("begin_probation"), field: "BEGIN_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("end_probation"), field: "END_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("contract_type"), field: "CONTRACT_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractList } },
                    { title: ("contract_no"), field: "CONTRACT_NO", editable: false, type: "" },
                    { title: ("begin_contract"), field: "BEGIN_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("end_contract"), field: "END_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("pay_type"), field: "PAY_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.payTypeList } },
                    { title: ("bank_type"), field: "BANK_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.bankTypeList } },
                    { title: ("bank_branch"), field: "BANK_BRANCH", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.bankBranchList } },
                    { title: ("account"), field: "ACCOUNT", editable: true, type: "" },
                    { title: ("cost_group"), field: "COST_GROUP", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.costgroupList } },
                    { title: ("cost_kind"), field: "COST_KIND", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.costkindList } },
                    { title: ("cost_center"), field: "TAC_ABPL_CD", editable: true, type: "" },
                    { title: ("tac_abpl_pk"), field: "TAC_ABPL_PK", editable: true, type: "", visible: false },
                    { title: ("union_yn"), field: "UNION_YN", editable: true, type: "boolean" },
                    { title: ("union_date"), field: "UNION_DATE", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("pit_tax_no"), field: "PIT_TAX_NO", editable: true, type: "" },
                    { title: ("remark"), field: "REMARK", editable: true, type: "" }

                ];

                if (this.salary_security === "Y") {
                    this.header1.push({ title: ("salary_yn"), type: "boolean", field: "SALARY_YN", editable: "true" });
                    this.header1.push({ title: ("ot_yn"), type: "boolean", field: "OT_YN", editable: "true" });
                    this.header1.push({ title: ("sal_period"), field: "SAL_PERIOD", editable: "true", type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.salPeriodList } });
                    this.header1.push({ title: ("salary_type"), field: "SALARY_TYPE", editable: "true", type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.salTypeList } });
                    this.header1.push({ title: ("pro_sal"), type: "", field: "PRO_SAL", editable: "false", format: "###,###,###.##" });
                    this.header1.push({ title: ("basic_sal"), type: "", field: "BASIC_SAL", editable: "false", format: "###,###,###.##" });


                    this.allowanceList.forEach((x, idx) => {
                        if (x.NUM1 === '1') {
                            this.header1.push({ title: x.NAME, field: "ALLOW_AMT" + (x.CODE.replace("A", "")), type: "", editable: false, format: "###,###,###.##" });
                        }
                    });
                }
            },

            async createHeader2() {
                this.header2 = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg } },
                    { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList2 } },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "" },
                    { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", alignment: "right" },
                    { title: ("social_yn"), field: "SOCIAL_YN", editable: true, type: "boolean" },
                    //{ title: ("social_no_old"  ), field:  "SOCIAL_NO_OLD"  , editable: true  ,  type: "" },
                    { title: ("social_no"), field: "SOCIAL_NO", editable: true, type: "" },
                    { title: ("social_dt"), field: "SOCIAL_DT", editable: true, type: "month", alignment: "right" },
                    { title: ("social_place"), field: "SOCIAL_PLACE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstSocialPlace } },
                    { title: ("health_yn"), field: "HEALTH_YN", editable: true, type: "boolean" },
                    { title: ("health_no"), field: "HEALTH_NO", editable: true, type: "" },
                    { title: ("health_dt"), field: "HEALTH_DT", editable: true, type: "month", alignment: "right" },
                    { title: ("health_place"), field: "HEALTH_PLACE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstHealthPlace } },
                    { title: ("unemp_yn"), field: "UNEMP_YN", editable: true, type: "boolean" },
                    { title: ("unemp_dt"), field: "UNEMP_DT", editable: true, type: "month", alignment: "right" },
                    { title: ("social_book"), field: "SOCIAL_BOOK", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstSocialBook } }
                ];

                if (this.salary_security === "Y") {
                    this.header2.push({ title: ("insurance_sal"), field: "INSURANCE_SAL", editable: true, type: "" });
                }

                this.header2.push({ title: ("book_submit_dt"), field: "BOOK_SUBMIT_DT", editable: true, type: "date", alignment: "right" });
                this.header2.push({ title: ("book_return_dt"), field: "BOOK_RETURN_DT", editable: true, type: "date", alignment: "right" });
                this.header2.push({ title: ("month_ins"), field: "MONTH_INS", editable: true, type: "" });
                this.header2.push({ title: ("note_ins_01"), field: "NOTE_INS_01", editable: true, type: "" });
                this.header2.push({ title: ("note_ins_02"), field: "NOTE_INS_02", editable: true, type: "" });

            },

            async orgchanged(org_pk, org) {
                if (this.dataOrgCompany != org["TCO_COMPANY_PK"]) {
                    this.dataOrgCompany = org["TCO_COMPANY_PK"];
                    await this.getDynamicData();
                    await this.createHeader();
                    this.$refs.idGrid.Clear();
                }
            },

            async orgchanged2(org_pk, org) {
                if (this.dataOrgCompany2 != org["TCO_COMPANY_PK"]) {
                    this.dataOrgCompany2 = org["TCO_COMPANY_PK"];
                    await this.getDynamicData2();
                    await this.createHeader2();
                    this.$refs.idGrid2.Clear();
                }
            },





            //================================TAB MANAGER==================================
            //=============================================================================
            async onSearch(p_search) {
                let pa = p_search;
                this.dsoManage.para = pa;

                this.$refs.idGrid.onSearch(this.dsoManage);
            },


            openGridDialog(data) {
                if (data.column.datafield == 'TAC_ABPL_CD') {
                    this.workingDataRow = data.rowindex;
                    this.$refs.costcenterdialog.dialogIsShow = true;
                }
            },

            callbackGridDialog(data) {
                if (!!data) {
                    this.$refs.idGrid.onSet("TAC_ABPL_CD", data.NAME, true, this.workingDataRow);
                    this.$refs.idGrid.onSet("TAC_ABPL_PK", data.PK, true, this.workingDataRow);
                }
            },


            async onSave(p_search) {
                let pa = p_search;
                this.dsoManage.para = pa;
                this.$refs.idGrid.onSave(this.dsoManage);

            },

            setRowNum(value) {
                this.rowNum = value;
            },

            //=============================================================================
            //=============================================================================


            //================================TAB INSURANCE================================
            //=============================================================================

            async onSearch2(p_search) {
                let pa = p_search;
                this.dsoInsurance.para = pa;
                this.$refs.idGrid2.onSearch(this.dsoInsurance);
            },

            async onSave2(p_search) {
                let pa = p_search;
                this.dsoInsurance.para = pa;
                this.$refs.idGrid2.onSave(this.dsoInsurance);
            },


            setRowNum2(value) {
                this.rowNum2 = value;
            },
            //=============================================================================
            //=============================================================================

            //REPORT

            //=============================================================================
            //=============================================================================



            async onReport1(report_no, p_search) {
                let p_param = [...p_search];
                p_param.push(this.salary_security);


                let reportInfo = this.report1.find(x => x.CODE === report_no);

                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";
                let startSalCol = 12;
                let reportHeader = {};
                let hiddenCols = [];
                let excel = [];
                let doc = {};
                let reportType = "excel";

                reportHeader = {
                    H1: this.$t("no"), H2: this.$t("organization"), H3: this.$t("work_group"), H4: this.$t("emp_id"), H5: this.$t("old_id"),
                    H6: this.$t("full_name"), H7: this.$t("photo"), H8: this.$t("id_num"), H9: this.$t("join_dt"), H10: this.$t("employee_type"),
                    H11: this.$t("project"), H12: this.$t("pro_sal"), H13: this.$t("basic_sal"),
                    H34: this.$t("birth_dt"), H35: this.$t("place_birth"), H36: this.$t("job_type"), H37: this.$t("pos_type"),
                    USER_NAME: this.user.USER_NAME
                };


                switch (report_no) {
                    case "01": {
                        if (this.salary_security === "Y") {

                            for (let i = 1; i <= 20; i++) {

                                let allowIdx = this.allowanceList.findIndex(x => Number(x.CODE.replace("A", "")) == i);
                                if (allowIdx >= 0) {
                                    let allow = this.allowanceList[allowIdx];

                                    if (allow.NUM1 === "1") {
                                        reportHeader["H" + (startSalCol + 1 + Number((allow.CODE.replace("A", ""))))] = allow.NAME;
                                    } else {
                                        hiddenCols.push((startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                                    }

                                } else {
                                    hiddenCols.push((startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                                }
                            }
                        } else {
                            hiddenCols = Array.from(Array(34), (_, x) => (x >= 12 && x <= 33) ? x : null).filter(x => x != null);
                        }


                        excel = [
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A2:AK5", data: reportHeader },//header
                                ],
                                insertRows: [
                                    {
                                        sequence: "continue",
                                        startRow: 6, proc: "hr_rpt_1010020_summary", params: [...p_param], imageColumns: ["BASE64"], dateColumns: ["JOIN_DT", "BIRTH_DT"], stringColumns: ["EMP_ID", "ID_NUM", "OLD_ID"]
                                    }
                                ],
                                // insertImages:{
                                //   rowAdded2:[
                                //     { proc: "hr_rpt_1010020_summary", params: [...p_param], multiple: 1},
                                //   ],
                                //   images:{
                                //     proc: "hr_rpt_1010020_summary_t", params: [...p_param]
                                //     // data:[
                                //     //  // {  TYPE: "PATH", PATH:"assets/images/1101778.png", CELL: "G5"}
                                //     // ]
                                //   }
                                // },
                                hideColumns: hiddenCols
                            },
                        ];

                        break;
                    }


                    case "02": {

                        startSalCol = 14;

                        if (this.salary_security === "Y") {
                            for (let i = 1; i <= 20; i++) {

                                let allowIdx = this.allowanceList.findIndex(x => Number(x.CODE.replace("A", "")) == i);
                                if (allowIdx >= 0) {
                                    let allow = this.allowanceList[allowIdx];

                                    if (allow.NUM1 === "1") {
                                        reportHeader["ALLOW_" + allow.CODE.replace("A", "")] = allow.NAME;
                                    } else {
                                        hiddenCols.push((startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                                    }

                                } else {
                                    hiddenCols.push((startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                                }
                            }
                        } else {
                            report_path = "report/10/10/standard/1010020_detail_no_sal.xlsx";
                            hiddenCols = Array.from(Array(67), (_, x) => (x >= 49 && x <= 66) ? x : null).filter(x => x != null);
                        }

                        excel = [
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A2:BN6", data: reportHeader },//header
                                ],
                                insertRows: [
                                    {
                                        sequence: "continue",
                                        startRow: 7, proc: "hr_rpt_1010020_detail", params: [...p_param], imageColumns: ["BASE64"], dateColumns: ["JOIN_DT", "BIRTH_DT", "LEFT_DT", "BEGIN_PROBATION", "END_PROBATION", "BEGIN_CONTRACT", "END_CONTRACT"], stringColumns: ["EMP_ID", "ID_NUM", "OLD_ID", "PERSON_ID", "ACCOUNT"],
                                    }
                                ],
                                hideColumns: hiddenCols
                            },
                        ];
                        break;
                    }

                    //docx test
                    case '03': {
                        reportType = "word";
                        doc = {
                            KEY: "TCO_ORG_PK",
                            proc: "hr_rpt_1010020_docx_test",
                            params: [this.user.TCO_COMPANY_PK],
                            details: {
                                EMPLOYEE: { proc: "hr_rpt_1010020_docx_test2", params: [this.user.TCO_COMPANY_PK], }
                            }
                        }


                        break;
                    }

                    default: report_path = ""; break;
                }

                if (!report_path) {
                    this.showNotification(
                        "danger",
                        this.$t("please_select_report"),
                        "",
                        4000
                    );
                    return;
                }

                this.isProcessing = true;

                let res = null;
                if (reportType === "excel") {
                    res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
                } else if (reportType === "word") {
                    res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, doc: JSON.stringify(doc), reporttype: "word" } });
                    this._DocSaveAs(res, "test.docx");
                    this.isProcessing = false;
                    return;
                }

                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

                this.isProcessing = false;

            },


            async onReport2(report_no, p_search) {
                let p_param = [...p_search];

                let reportInfo = this.report2.find(x => x.CODE === report_no);


                let report_path = reportInfo.REPORT_PATH;
                let startSalCol = 12;
                let reportHeader = {};
                let hiddenCols = [];
                let excel = [];

                let report_name = reportInfo.NAME + ".xlsx";

                reportHeader = {
                    USER_NAME: this.user.USER_NAME
                };


                switch (report_no) {
                    case "01": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A2:X4", data: reportHeader },//header
                                ],
                                insertRows: [
                                    {
                                        sequence: "continue",
                                        startRow: 6, proc: "hr_rpt_1010020_insurance", params: [...p_param], dateColumns: ["JOIN_DT", "LEFT_DT", "SUBMIT_BOOK_DT", "RETURN_BOOK_DT"], stringColumns: ["EMP_ID", "ID_NUM", "OLD_ID"],
                                    }
                                ],

                            },
                        ];

                        break;
                    }

                    default: report_path = ""; break;
                }

                if (!report_path) {
                    this.showNotification(
                        "danger",
                        this.$t("please_select_report"),
                        "",
                        4000
                    );
                    return;
                }

                this.isProcessing = true;

                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

                this.isProcessing = false;

            },
        }


    }
</script>
