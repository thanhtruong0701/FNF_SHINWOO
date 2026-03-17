<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <BaseTabs ref="tabs">
            <BaseTab :name="$t('management')">
                <v-row align="center" class="px-2">
                    <hr-basic-filter ref="filterManagement" :buttons="['search','save']" :foreigner="true"
                        @onsearch="onSearchManagement" @onsave="onSaveManagement" @orgchanged="orgchangedManagement" @onReport2="onReportManagement"
                        :isProcess="isProcessing" 
                        :menu_cd="'1011160'" :tab_id="'MANAGEMENT'"
                    ></hr-basic-filter>
                </v-row>

                <BaseGridView ref='idGridManagement' :editable="true" :headertype="1"
                    :height="limitHeight" :header="headerManagement" :id="'idGridManagement'"
                    :menu_cd="'1011160'" allow-cookie>
                </BaseGridView>
            </BaseTab>

            <BaseTab :name="$t('family')" :eager="false">
                <v-row align="center" class="px-2">
                    <hr-basic-filter ref="filterFamily"  :foreigner="true"
                        @onadd="onSelectEmployee" @ondelete="onDeleteFamily"
                        @onsearch="onSearchFamily" @onsave="onSaveFamily" @orgchanged="orgchangedFamily" @onReport2="onReportFamily"
                        :isProcess="isProcessing" 
                        :menu_cd="'1011160'" :tab_id="'FAMILY'"
                    ></hr-basic-filter>
                    <BaseGridView ref='idGridFamily' :editable="true" :headertype="1"
                        :height="limitHeight" :header="headerFamily" :id="'idGridFamily'"
                        :menu_cd="'1011160'" allow-cookie>
                    </BaseGridView>
                </v-row>
            </BaseTab>
            <BaseTab :name="$t('expiration')" :eager="false">
                <BaseTabs ref="exTabs" :bgcolor="'indigo darken-3'">
                    <BaseTab :name="$t('management')" :eager="false">
                        <v-row align="center" class="px-2">
                            <hr-basic-filter ref="filterManagementEx" :buttons="['search','save']" :foreigner="true"
                                @onsearch="onSearchManagementEx" @onsave="onSaveManagementEx" 
                                @orgchanged="orgchangedManagementEx" @onReport2="onReportManagementEx"
                                :isProcess="isProcessing" 
                                :menu_cd="'1011160'" :tab_id="'MANAGEMENT_EX'"
                            ></hr-basic-filter>
                        </v-row>

                        <v-row class="px-4 py-1" justify="center" align="center">
                            <v-col cols="12" lg="3" class="py-1 px-1">
                                <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('expiration_kind')" :lstData="lstExpirationKind" v-model="selectedExpirationKind" > </BaseSelect>
                            </v-col>

                            <v-col cols="12" lg="3" class="py-0 px-0">
                                <v-row no-gutters >
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('expiration_for')" :lstData="lstExpirationFor" v-model="selectedExpirationFor" > </BaseSelect>
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('have_data')" :lstData="lstExpirationHaveData" v-model="selectedExpirationHaveData" > </BaseSelect>
                                    </v-col>
                                </v-row>
                                
                            </v-col>

                            <v-col cols="12" lg="3" class="px-0 py-1">
                                <v-row no-gutters >
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseDatePicker start   v-model="selectedFromDateEx" outlined  :label="$t('expire_from')"  class="px-0"></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseDatePicker end   v-model="selectedToDateEx" outlined  :label="$t('expire_to')"  class="px-0"></BaseDatePicker>
                                    </v-col>
                                </v-row>
                            </v-col>

                            <v-col cols="12" lg="3" class="py-1 px-1">

                            </v-col>
                        </v-row>

                        <BaseGridView ref='idGridExpiration' :editable="true" :headertype="1"
                            :height="limitHeight2" :header="headerExpiration" :id="'idGridExpiration'"
                            :menu_cd="'1011160'" allow-cookie>
                        </BaseGridView>

                    </BaseTab>
                    <BaseTab :name="$t('history')" :eager="false">
                        <v-row align="center" class="px-2">
                            <hr-basic-filter ref="filterHistoryEx" :buttons="['search']" :foreigner="true"
                                @onsearch="onSearchHistoryEx"
                                @orgchanged="orgchangedHistoryEx" @onReport2="onReportHistoryEx"
                                :isProcess="isProcessing" 
                                :menu_cd="'1011160'" :tab_id="'History_EX'"
                            ></hr-basic-filter>
                        </v-row>

                        <v-row class="px-4 py-1" justify="center" align="center">
                            <v-col cols="12" lg="3" class="py-1 px-1">
                                <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('expiration_kind')" :lstData="lstExpirationKind" v-model="selectedExpirationKindHis" > </BaseSelect>
                            </v-col>

                            <v-col cols="12" lg="3" class="py-1 px-1">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('expiration_for')" :lstData="lstExpirationFor" v-model="selectedExpirationForHis" > </BaseSelect>
                            </v-col>

                            <v-col cols="12" lg="3" class="px-0 py-1">
                                <v-row no-gutters >
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseDatePicker null   v-model="selectedFromDateExHis" outlined  :label="$t('expire_from')"  class="px-0"></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 ">
                                        <BaseDatePicker null   v-model="selectedToDateExHis" outlined  :label="$t('expire_to')"  class="px-0"></BaseDatePicker>
                                    </v-col>
                                </v-row>
                            </v-col>

                            <v-col cols="12" lg="3" class="py-1 px-1">

                            </v-col>
                        </v-row>

                        <BaseGridView ref='idGridExpirationHis' :editable="true" :headertype="1"
                            :height="limitHeight2" :header="headerExpirationHis" :id="'idGridExpirationHis'"
                            :menu_cd="'1011160'" allow-cookie>
                        </BaseGridView>

                    </BaseTab>
                </BaseTabs>
            </BaseTab>
            <BaseTab :name="$t('rent_house')" :eager="false">
                <BaseTabs ref="rentTabs" :bgcolor="'indigo darken-3'">
                    <BaseTab :name="$t('management')" :eager="false">
                        <v-row align="center" class="px-2">
                            <hr-basic-filter ref="filterRentHouse" :buttons="['search','save']" :foreigner="true"
                                @onsearch="onSearchRentHouse" @onsave="onSaveRentHouse" @orgchanged="orgchangedRentHouse" @onReport2="onReportRentHouse"
                                :isProcess="isProcessing" 
                                :menu_cd="'1011160'" :tab_id="'RentHouse'"
                            ></hr-basic-filter>
                        </v-row>

                        <BaseGridView ref='idGridRentHouse' :editable="true" :headertype="1"
                            :height="limitHeight2" :header="headerRentHouse" :id="'idGridRentHouse'"
                            :menu_cd="'1011160'" allow-cookie>
                        </BaseGridView>
                    </BaseTab>

                    <BaseTab :name="$t('history')" :eager="false">
                        <v-row align="center" class="px-2">
                            <hr-basic-filter ref="filterRentHouseHis" :buttons="['search']" :foreigner="true"
                                @onsearch="onSearchRentHouseHis" @orgchanged="orgchangedRentHouseHis" @onReport2="onReportRentHouseHis"
                                :isProcess="isProcessing" 
                                :menu_cd="'1011160'" :tab_id="'RentHouseHis'"
                            ></hr-basic-filter>
                        </v-row>

                        <BaseGridView ref='idGridRentHouseHis' :editable="true" :headertype="1"
                            :height="limitHeight2" :header="headerRentHouseHis" :id="'idGridRentHouseHis'"
                            :menu_cd="'1011160'" allow-cookie>
                        </BaseGridView>
                    </BaseTab>
                </BaseTabs>
            </BaseTab>
        </BaseTabs>

        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAddNewFAM" :multiSelectMode="false" :foreigner="true"></employee-dialog>
    </v-container>
</template>

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import moment from 'moment'


export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
        'employee-dialog':EmployeeDialog,
    },

    data: () => ({
        selectedCompany: null,
        selectedCompanyFAM: null,
        selectedCompanyEx:null,
        selectedCompanyExHis:null,
        selectedCompanyRent: null,
        selectedCompanyRentHis: null,
        headerManagement:[],
        headerFamily:[],
        headerExpiration:[],
        headerExpirationHis:[],
        headerRentHouse:[],
        headerRentHouseHis:[],
        lstOrg:[],
        wgList            : [],
        relationList      : [],
        lstEmpStatus      : [],
        lstResignType     : [],
        lstEmpType        : [],
        lstJobType        : [],
        lstPosType        : [],
        birthPlaceList    : [],
        genderList        : [],
        marriedList       : [],
        placeIDList       : [],
        nationList        : [],
        eduList           : [],
        ethnicList        : [],
        religList         : [],
        nativeCountryList : [],
        bankTypeList      : [],
        bankBranchList    : [],
        probList          : [],
        contractList      : [],
        sexList           : [],

        relationListFam   : [],
        genderListFam   : [],
        nationListFam   : [],

        selectedExpirationKind: null,
        selectedExpirationKindHis: null,
        selectedExpirationFor: null,
        selectedExpirationForHis: null,
        selectedFromDateEx: null,
        selectedToDateEx: null,
        selectedFromDateExHis: null,
        selectedToDateExHis: null,
        selectedExpirationHaveData: null,
        lstExpirationKind: [],
        //lstExpirationKindHis: [],
        lstExpirationFor: [],
        //lstExpirationForHis: [],
        lstExpirationHaveData: null,
        relationListEx : [],
        relationListExHis : [],
        nationListEx : [],
        nationListExHis : [],
        lstPosTypeEx: [],
        lstPosTypeExHis: [],

        lstPosTypeRent     : [],
        lstPosTypeRentHis     : [],
        

        dsoManage: {
            type: 'grid',
            selpro: 'hr_sel_1011160_grid_manage',
            updpro: 'hr_upd_1011160_grid_manage',
            elname: [
                "_rowstatus", "PK", "TCO_ORG_PK", "THR_WG_PK", "ID_NUM", "FULL_NAME", "FULL_KNAME", "JOIN_DT", "LEFT_DT", "RESIGN_TYPE",
                "EMPLOYEE_TYPE", "JOB_TYPE", "POS_TYPE", "PERMANENT_ADDR", "PRESENT_ADDR", "NATION", "TEL", "EMAIL", "BIRTH_DT",
                "PLACE_BIRTH", "MARRIED_YN", "PERSON_ID", "ISSUE_DT", "PLACE_PER_ID", "NATIVE_COUNTRY ", "EDU_TYPE", "ETHNIC_TYPE", "RELIG_TYPE",
                "PASS_PORT_NO", "PASS_PORT_DT", "PAY_TYPE", "BANK_TYPE", "BANK_BRANCH", "ACCOUNT", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "UNION_YN", "UNION_DATE",
                "PIT_TAX_NO", "REMARK", "SALARY_YN", "OT_YN", "SAL_PERIOD", "SALARY_TYPE", "SEX"
                , "NEW_PASSPORT", "PASSPORT_PK", "PASSPORT_NO", "PASSPORT_FROM_DT", "PASSPORT_TO_DT"
                , "NEW_VISA", "VISA_PK", "VISA_NO", "VISA_FROM_DT", "VISA_TO_DT"
                , "NEW_RESIDENCE", "RESIDENCE_PK", "RESIDENCE_NO", "RESIDENCE_FROM_DT", "RESIDENCE_TO_DT"
                , "NEW_WORKING_PERMIT", "WORKING_PERMIT_PK", "WORKING_PERMIT_NO", "WORKING_PERMIT_FROM_DT", "WORKING_PERMIT_TO_DT", "WORKING_PERMIT_CLASSIFICATION", "WORKING_PERMIT_ISSUE_PLACE"
                , "NEW_RENT_HOUSE", "RENT_HOUSE_PK", "RENT_HOUSE_HOUSEHOLDER", "RENT_HOUSE_FEE", "RENT_HOUSE_DEPOSIT", "RENT_HOUSE_PAYMENT_DT", "RENT_HOUSE_FROM_DT", "RENT_HOUSE_TO_DT"
            ],
            requirecol: [
                'FULL_NAME'
            ]
        },

        dsoFamily: {
            type: 'grid',
            selpro: 'hr_sel_1011160_grid_relation',
            updpro: 'hr_upd_1011160_grid_relation',
            elname: [
                "_rowstatus", "PK", "THR_EMP_PK", "FULL_NAME", "RELATION", "SEX", "BIRTH_DT", "BIRTH_PLACE", "ADDRESS", "NATION", "TELEPHONE", "DEPEND_FLAG", "START_DT", "END_DT"
                , "NEW_PASSPORT", "PASSPORT_PK", "PASSPORT_NO", "PASSPORT_FROM_DT", "PASSPORT_TO_DT", "NEW_VISA", "VISA_PK", "VISA_NO", "VISA_FROM_DT", "VISA_TO_DT"
            ],
            requirecol:[ "FULL_NAME", "RELATION"]
        },
        
        dsoExpiration: {
            type: 'grid',
        },

        dsoExpirationHis: {
            type: 'grid',
        },

        dsoRentHouse: {
            type: 'grid',
            selpro: 'hr_sel_1011160_grid_rent_house',
            updpro: 'hr_upd_1011160_grid_rent_house',
            elname: [ "_rowstatus", "PK", "THR_EMP_PK", "CREATE_NEW", "HOUSEHOLDER", "RENTAL_AMT", "DEPOSIT_AMT", "PAYMENT_DT", "FROM_DT", "TO_DT", "REMARK"],
            requirecol:[ "HOUSEHOLDER"]
        },

        dsoRentHouseHis: {
            type: 'grid',
            selpro: 'hr_sel_1011160_rent_house_his',
        }
    }),

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 260
        },
        limitHeight2() {
            return this.windowHeight - 350
        },        
    },

    async created() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);

        this.lstExpirationKind = [
            { CODE: 'PASSPORT', NAME: this.$t('passport') },
            { CODE: 'VISA', NAME: this.$t('visa') },
            { CODE: 'RESIDENCE', NAME: this.$t('residence') },
            { CODE: 'WORK_PERMIT', NAME: this.$t('work_permit') },
        ];

        this.lstExpirationFor = [
            { CODE: 'EMPLOYEE', NAME: this.$t('employee') },
            { CODE: 'FAMILY', NAME: this.$t('family') },
        ];

        this.lstExpirationHaveData = [
            //{ CODE: 'ALL', NAME: this.$t('select_all') },
            { CODE: 'Y', NAME: this.$t('have_data') },
            { CODE: 'N', NAME: this.$t('no_data') },
        ];
    },

    watch:{
        selectedExpirationKind: function(value) {
            if(!!value && this.$refs.idGridExpiration) {
                this.$refs.idGridExpiration.Clear();
                this.expirationHeader();
            }
        },

        selectedExpirationKindHis: function(value) {
            if(!!value && this.$refs.idGridExpirationHis) {
                this.$refs.idGridExpirationHis.Clear();
                this.expirationHeaderHis();
            }
        },
    },

    methods: {
        //================================================================
        //TAB MANAGEMENT
        //================================================================
        async orgchangedManagement(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];
                await this.prepareCommonManagement();
                this.$refs.idGridManagement.Clear();
            }
        },

        async prepareCommonManagement() {
            this.wgList = await this._getWorkGroup(this.selectedCompany);

            let parentCodes = [
                "HR0019", "HR0024", "HR0022", "HR0004", "HR0017", "HR0010", "HR0008"
                , "HR0021", "HR0007", "HR0252", "HR0014", "HR0009", "HR0011", "HR0015"
                , "HR0016", "HR0021", "HR0030", "HR0056", "HR0023", "HR0040", "HR0020"

            ];

            let parentCodes2 = [
                "HR0116", "HR0092", "HR0093", "HR0002", "HR0001", "HR0013", "HR0012"
                , "HR0175", 'HR0007'
            ];


            let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);
            let listCommonCode2 = await this._getCommonCode2(parentCodes2, this.selectedCompany);


            //this.allowanceList = listCommonCode[0];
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
            //this.salPeriodList = listCommonCode[16];
            //this.salTypeList = listCommonCode[17];
            //this.payTypeList = listCommonCode[18];
            //this.moneyKindList = listCommonCode[19];
            this.bankTypeList = listCommonCode[20];

            this.bankBranchList = listCommonCode2[0];
            //this.costgroupList = listCommonCode2[1];
            //this.costkindList = listCommonCode2[2];
            this.probList = listCommonCode2[3];
            this.contractList = listCommonCode2[4];
            this.sexList = listCommonCode2[8];
            this.sexList.push({ CODE: ' ', NAME: this.$t("other") });

            let maritals = [
                { CODE: "N", NAME: this.$t("single") },
                { CODE: "Y", NAME: this.$t("married") },
                { CODE: "D", NAME: this.$t("divorced") },
            ];


            this.headerManagement = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true },
                { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList }, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true},
                { title: ("id_num"), field: "ID_NUM", editable: true, type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", editable: true, type: "", fixed: true },
                { title: ("full_kname"), field: "FULL_KNAME", editable: true, type: "", fixed: true },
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
                //{ title: ("person_id"), field: "PERSON_ID", editable: true, type: "" },
                //{ title: ("issue_dt"), field: "ISSUE_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("place_per_id"), field: "PLACE_PER_ID", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.placeIDList } },
                //{ title: ("native_country"), field: "NATIVE_COUNTRY", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.nativeCountryList } },
                //{ title: ("edu_type"), field: "EDU_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.eduList } },
                //{ title: ("ethnic_type"), field: "ETHNIC_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.ethnicList } },
                //{ title: ("relig_type"), field: "RELIG_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.religList } },
                //{ title: ("pass_port_no"), field: "PASS_PORT_NO", editable: true, type: "" },
                //{ title: ("pass_port_dt"), field: "PASS_PORT_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("prob_type"), field: "PROB_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.probList } },
                //{ title: ("begin_probation"), field: "BEGIN_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("end_probation"), field: "END_PROBATION", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("contract_type"), field: "CONTRACT_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractList } },
                //{ title: ("contract_no"), field: "CONTRACT_NO", editable: false, type: "" },
                //{ title: ("begin_contract"), field: "BEGIN_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("end_contract"), field: "END_CONTRACT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                //{ title: ("pay_type"), field: "PAY_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.payTypeList } },
                { title: ("bank_type"), field: "BANK_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.bankTypeList } },
                { title: ("bank_branch"), field: "BANK_BRANCH", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.bankBranchList } },
                { title: ("account"), field: "ACCOUNT", editable: true, type: "" },
                //{ title: ("cost_group"), field: "COST_GROUP", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.costgroupList } },
                //{ title: ("cost_kind"), field: "COST_KIND", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.costkindList } },
                //{ title: ("cost_center"), field: "TAC_ABPL_CD", editable: true, type: "" },
                //{ title: ("tac_abpl_pk"), field: "TAC_ABPL_PK", editable: true, type: "", visible: false },
                //{ title: ("union_yn"), field: "UNION_YN", editable: true, type: "boolean" },
                //{ title: ("union_date"), field: "UNION_DATE", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                { title: ("pit_tax_no"), field: "PIT_TAX_NO", editable: true, type: "" },
                //{ title: ("remark"), field: "REMARK", editable: true, type: "" }

                { title: ("new_passport"), field: "NEW_PASSPORT", editable: true, type: "boolean", group1: "passport" },
                { title: ("passport_no"), field: "PASSPORT_NO", editable: true, type: "", group1: "passport" },
                { title: ("passport_from_dt"), field: "PASSPORT_FROM_DT", editable: true, type: "date", group1: "passport" },
                { title: ("passport_to_dt"), field: "PASSPORT_TO_DT", editable: true, type: "date", group1: "passport" },

                { title: ("new_visa"), field: "NEW_VISA", editable: true, type: "boolean", group1: "visa" },
                { title: ("visa_no"), field: "VISA_NO", editable: true, type: "", group1: "visa" },
                { title: ("visa_from_dt"), field: "VISA_FROM_DT", editable: true, type: "date", group1: "visa" },
                { title: ("visa_to_dt"), field: "VISA_TO_DT", editable: true, type: "date", group1: "visa" },

                { title: ("new_residence"), field: "NEW_RESIDENCE", editable: true, type: "boolean", group1: "residence" },
                { title: ("residence_no"), field: "RESIDENCE_NO", editable: true, type: "", group1: "residence" },
                { title: ("residence_from_dt"), field: "RESIDENCE_FROM_DT", editable: true, type: "date", group1: "residence" },
                { title: ("residence_to_dt"), field: "RESIDENCE_TO_DT", editable: true, type: "date", group1: "residence" },

                { title: ("new_working_permit"), field: "NEW_WORKING_PERMIT", editable: true, type: "boolean", group1: "working_permit" },
                { title: ("working_permit_no"), field: "WORKING_PERMIT_NO", editable: true, type: "", group1: "working_permit" },
                { title: ("working_permit_from_dt"), field: "WORKING_PERMIT_FROM_DT", editable: true, type: "date", group1: "working_permit" },
                { title: ("working_permit_to_dt"), field: "WORKING_PERMIT_TO_DT", editable: true, type: "date", group1: "working_permit" },
                { title: ("working_permit_classification"), field: "WORKING_PERMIT_CLASSIFICATION", editable: true, type: "", group1: "working_permit" },
                { title: ("working_permit_issue_place"), field: "WORKING_PERMIT_ISSUE_PLACE", editable: true, type: "", group1: "working_permit" },

                { title: ("new_rent_house"), field: "NEW_RENT_HOUSE", editable: true, type: "boolean", group1: "rent_house" },
                { title: ("rent_house_householder"), field: "RENT_HOUSE_HOUSEHOLDER", editable: true, type: "", group1: "rent_house" },
                { title: ("rent_house_fee"),  field: "RENT_HOUSE_FEE",  type: "", editable: true, format:"###,###,###.##", group1: "rent_house" },
                { title: ("rent_house_deposit"),  field: "RENT_HOUSE_DEPOSIT",  type: "", editable: true, format:"###,###,###.##", group1: "rent_house" },
                { title: ("rent_house_payment_dt"), field: "RENT_HOUSE_PAYMENT_DT", editable: true, type: "date", group1: "rent_house" },
                { title: ("rent_house_from_dt"), field: "RENT_HOUSE_FROM_DT", editable: true, type: "date", group1: "rent_house" },
                { title: ("rent_house_to_dt"), field: "RENT_HOUSE_TO_DT", editable: true, type: "date", group1: "rent_house" },
            ];
        },
        
        async onSearchManagement( p_search ){
            this.dsoManage.para = p_search;
            this.$refs.idGridManagement.onSearch(this.dsoManage);
        },

        async onSaveManagement( p_search ){
            this.dsoManage.para = p_search;
            this.$refs.idGridManagement.onSave(this.dsoManage);
        },

        async onReportManagement(reportInfo, p_search) {

        },
        //================================================================

        //================================================================
        //TAB FAMILY
        //================================================================

        async orgchangedFamily(org_pk, org) {
            if (this.selectedCompanyFAM != org["TCO_COMPANY_PK"]) {
                this.selectedCompanyFAM = org["TCO_COMPANY_PK"];
                await this.prepareFamily();
                this.$refs.idGridFamily.Clear();
            }
        },

        async prepareFamily(){

            let parentCodes = [
                "HR0024", "HR0009", 'HR0007'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompanyFAM  );
            this.relationListFam = listCommonCode[0];
            this.nationListFam = listCommonCode[1];
            this.genderListFam = listCommonCode[2];
            this.genderListFam.push({ CODE: ' ', NAME: this.$t("other") })

            this.headerFamily = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true },
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("emp_name"),  field: "EMP_NAME",  type: "", fixed: true},

                { title: ("full_name"),  field: "FULL_NAME", editable: true,  type: "", width: 250, fixed: true},
                { title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListFam}},
                { title: ("gender"),  field: "SEX",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.genderListFam}},
                { title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , editable: true},
                { title: ("birth_place"),  field: "BIRTH_PLACE",  type: "", editable: true},
                { title: ("address"),  field: "ADDRESS",  type: "", editable: true},
                { title: ("nation"),  field: "NATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.nationListFam}},
                { title: ("telephone"),  field: "TELEPHONE",  type: "", editable: true},
                { title: ("depend_flag"),  field: "DEPEND_FLAG",  type: "boolean", editable: true},
                { title: ("start_dt"),  field: "START_DT",  type: "date" , editable: true},
                { title: ("end_dt"),  field: "END_DT",  type: "date" , editable: true},

                { title: ("new_passport"),  field: "NEW_PASSPORT",  type: "boolean", editable: true},
                { title: ("passport_no"),  field: "PASSPORT_NO",  type: "", editable: true},
                { title: ("passport_from_dt"),  field: "PASSPORT_FROM_DT",  type: "date" , editable: true},
                { title: ("passport_to_dt"),  field: "PASSPORT_TO_DT",  type: "date" , editable: true},

                { title: ("new_visa"),  field: "NEW_VISA",  type: "boolean", editable: true},
                { title: ("visa_no"),  field: "VISA_NO",  type: "", editable: true},
                { title: ("visa_from_dt"),  field: "VISA_FROM_DT",  type: "date" , editable: true},
                { title: ("visa_to_dt"),  field: "VISA_TO_DT",  type: "date" , editable: true},
            ];
        },

        onSelectEmployee(){
            this.$refs.employeeDialog.dialogIsShow = true
        },

        async onSearchFamily(p_search){
            this.dsoFamily.para = p_search;
            this.$refs.idGridFamily.onSearch(this.dsoFamily);
        },

        onAddNewFAM(datas) {
            if (datas && !Array.isArray(datas)) {
                const selectedData = datas;

                let newRow = {
                    THR_EMP_PK: selectedData.PK,
                    TCO_ORG_PK : selectedData.TCO_ORG_PK,
                    EMP_ID: selectedData.EMP_ID,
                    EMP_NAME: selectedData.FULL_NAME,
                    _rowstatus: 'i'
                };

                this.$refs.idGridFamily.onAdd(newRow);
            } else {
                // xu ly array
                let _datas = datas.map(x => {
                    const selectedData = x;

                    let newRow = {
                        THR_EMP_PK: selectedData.PK,
                        TCO_ORG_PK : selectedData.TCO_ORG_PK,
                        EMP_ID: selectedData.EMP_ID,
                        EMP_NAME: selectedData.FULL_NAME,
                        _rowstatus: 'i'
                    };

                    return newRow;
                });

                this.$refs.idGridFamily.onAdds(_datas);
            }
        },

        async onSaveFamily(p_search){
            this.dsoFamily.para = p_search;
            return await this.$refs.idGridFamily.onSave(this.dsoFamily);
        },

        async onDeleteFamily(p_search){
            this.dsoFamily.para = p_search;
            return await this.$refs.idGridFamily.onDelete(this.dsoFamily);
        },

        async onReportFamily(reportInfo, p_search) {

        },
        //================================================================


        //================================================================
        //TAB EXPIRATION
        //================================================================
        //tab-management
        async orgchangedManagementEx(org_pk, org) {
            if (this.selectedCompanyEx != org["TCO_COMPANY_PK"]) {
                this.selectedCompanyEx = org["TCO_COMPANY_PK"];
                await this.expirationHeader();
                this.$refs.idGridExpiration.Clear();
            }
        },

        async expirationHeader(){
            let parentCodes = [
                "HR0024", "HR0009", 'HR0008'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompanyEx  );
            this.relationListEx = listCommonCode[0];
            this.nationListEx = listCommonCode[1];
            this.lstPosTypeEx = listCommonCode[2];

            this.dsoExpiration.elname = [
                "_rowstatus", "PK", "THR_EMP_PK", "THR_FAMILY_PK", "CREATE_NEW", "DOCUMENT_NO", "FROM_DT", "TO_DT", 'REMARK'
            ];

            this.headerExpiration = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true, width: 250 },
                { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true},
                { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", fixed: true, width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                { title: ("pos_type"), field: "POS_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstPosTypeEx } },
                { title: ("nation"), field: "NATION", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.nationListEx } },

                { title: ("relation"),  field: "RELATION",  type: "list", editable: false, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListEx}},
                { title: ("relation_name"),  field: "RELATION_NAME", editable: false,  type: ""},
                { title: ("create_new"),  field: "CREATE_NEW",  type: "boolean", editable: true},
            ];

            if(this.selectedExpirationKind == "PASSPORT") {
                this.headerExpiration.push({ title: ("passport_no"),  field: "DOCUMENT_NO", editable: true,  type: ""});

                this.dsoExpiration.selpro = "hr_sel_1011160_expr_pp";
                this.dsoExpiration.updpro = "hr_upd_1011160_expr_pp";
            }

            if(this.selectedExpirationKind == "VISA") {
                this.headerExpiration.push({ title: ("visa_no"),  field: "DOCUMENT_NO", editable: true,  type: ""})

                this.dsoExpiration.selpro = "hr_sel_1011160_expiration_visa";
                this.dsoExpiration.updpro = "hr_upd_1011160_expiration_visa";
            }

            if(this.selectedExpirationKind == "RESIDENCE") {
                this.headerExpiration.push({ title: ("residence_no"),  field: "DOCUMENT_NO", editable: true,  type: ""});

                this.dsoExpiration.selpro = "hr_sel_1011160_expr_resi";
                this.dsoExpiration.updpro = "hr_upd_1011160_expr_resi";
            }

            if(this.selectedExpirationKind == "WORK_PERMIT") {
                this.headerExpiration.push({ title: ("working_permit_no"),  field: "DOCUMENT_NO", editable: true,  type: ""})
                this.headerExpiration.push({ title: ("working_permit_classification"),  field: "WORKING_PERMIT_CLASSIFICATION", editable: true,  type: ""})
                this.headerExpiration.push({ title: ("working_permit_issue_place"),  field: "WORKING_PERMIT_ISSUE_PLACE", editable: true,  type: ""})

                this.dsoExpiration.elname.push("WORKING_PERMIT_CLASSIFICATION");
                this.dsoExpiration.elname.push("WORKING_PERMIT_ISSUE_PLACE");

                this.dsoExpiration.selpro = "hr_sel_1011160_expr_wp";
                this.dsoExpiration.updpro = "hr_upd_1011160_expr_wp";
            }

            this.headerExpiration.push({ title: ("from_dt"),  field: "FROM_DT",  type: "date" , editable: true});
            this.headerExpiration.push({ title: ("to_dt"),  field: "TO_DT",  type: "date" , editable: true});
            this.headerExpiration.push({ title: ("remark"),  field: "REMARK", editable: true,  type: ""})
        },

        getParameterEx(){
            let pa = [...this.$refs.filterManagementEx.onGetFilterParam()];
            pa.push(this.selectedExpirationKind);
            pa.push(this.selectedExpirationFor);
            pa.push(this.selectedExpirationHaveData);
            pa.push(this.selectedFromDateEx);
            pa.push(this.selectedToDateEx);

            return pa;
        },
        
        async onSearchManagementEx(p_search) {
            this.dsoExpiration.para = this.getParameterEx();
            this.$refs.idGridExpiration.onSearch(this.dsoExpiration);
        },

        async onSaveManagementEx(p_search) {
            this.dsoExpiration.para = this.getParameterEx();
            return await this.$refs.idGridExpiration.onSave(this.dsoExpiration);
        },

        async onReportManagementEx(reportInfo, p_search) {

        },


        //tab-history
        async orgchangedHistoryEx(org_pk, org) {
            if (this.selectedCompanyExHis != org["TCO_COMPANY_PK"]) {
                this.selectedCompanyExHis = org["TCO_COMPANY_PK"];
                await this.expirationHeaderHis();
                this.$refs.idGridExpirationHis.Clear();
            }
        },

        async expirationHeaderHis(){
            let parentCodes = [
                "HR0024", "HR0009", 'HR0008'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompanyExHis  );
            this.relationListExHis = listCommonCode[0];
            this.nationListExHis = listCommonCode[1];
            this.lstPosTypeExHis = listCommonCode[2];

            this.headerExpirationHis = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true, width: 250 },
                { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" , fixed: true},
                { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", fixed: true, width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                { title: ("pos_type"), field: "POS_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstPosTypeExHis } },
                { title: ("nation"), field: "NATION", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.nationListExHis } },

                { title: ("relation"),  field: "RELATION",  type: "list", editable: false, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListExHis}},
                { title: ("relation_name"),  field: "RELATION_NAME", editable: false,  type: ""},
            ];

            if(this.selectedExpirationKindHis == "PASSPORT") {
                this.headerExpirationHis.push({ title: ("passport_no"),  field: "DOCUMENT_NO", editable: false,  type: ""});

                this.dsoExpirationHis.selpro = "hr_sel_1011160_expr_pp_his";
            }

            if(this.selectedExpirationKindHis == "VISA") {
                this.headerExpirationHis.push({ title: ("visa_no"),  field: "DOCUMENT_NO", editable: false,  type: ""})

                this.dsoExpirationHis.selpro = "hr_sel_1011160_expr_visa_his";
            }

            if(this.selectedExpirationKindHis == "RESIDENCE") {
                this.headerExpirationHis.push({ title: ("residence_no"),  field: "DOCUMENT_NO", editable: false,  type: ""});

                this.dsoExpirationHis.selpro = "hr_sel_1011160_expr_resi_his";
            }

            if(this.selectedExpirationKindHis == "WORK_PERMIT") {
                this.headerExpirationHis.push({ title: ("working_permit_no"),  field: "DOCUMENT_NO", editable: false,  type: ""})
                this.headerExpirationHis.push({ title: ("working_permit_classification"),  field: "WORKING_PERMIT_CLASSIFICATION", editable: false,  type: ""})
                this.headerExpirationHis.push({ title: ("working_permit_issue_place"),  field: "WORKING_PERMIT_ISSUE_PLACE", editable: false,  type: ""})

                this.dsoExpirationHis.elname.push("WORKING_PERMIT_CLASSIFICATION");
                this.dsoExpirationHis.elname.push("WORKING_PERMIT_ISSUE_PLACE");

                this.dsoExpirationHis.selpro = "hr_sel_1011160_expr_wp_his";
            }

            this.headerExpirationHis.push({ title: ("from_dt"),  field: "FROM_DT",  type: "date" , editable: false});
            this.headerExpirationHis.push({ title: ("to_dt"),  field: "TO_DT",  type: "date" , editable: false});
            this.headerExpirationHis.push({ title: ("remark"),  field: "REMARK", editable: false,  type: ""})
        },

        getParameterExHis(){
            let pa = [...this.$refs.filterHistoryEx.onGetFilterParam()];
            pa.push(this.selectedExpirationKindHis);
            pa.push(this.selectedExpirationForHis);
            pa.push('');
            pa.push(this.selectedFromDateExHis);
            pa.push(this.selectedToDateExHis);

            return pa;
        },
        
        async onSearchHistoryEx(p_search) {
            this.dsoExpirationHis.para = this.getParameterExHis();
            this.$refs.idGridExpirationHis.onSearch(this.dsoExpirationHis);
        },

        async onReportHistoryEx(reportInfo, p_search) {

        },


        //================================================================


        //================================================================
        //TAB RENT HOUSE
        //================================================================
        //tab-management
        
        async orgchangedRentHouse(org_pk, org) {
            if (this.selectedCompanyRent != org["TCO_COMPANY_PK"]) {
                this.selectedCompanyRent = org["TCO_COMPANY_PK"];
                await this.prepareRentHouse();
                this.$refs.idGridRentHouse.Clear();
            }
        },

        async prepareRentHouse(){
            let parentCodes = [
                'HR0008'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompanyRent  );
            this.lstPosTypeRent = listCommonCode[0];

            this.headerRentHouse = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true , width: 250},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", fixed: true, width: 250},

                { title: ("sex"), field: "SEX", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.sexList } },
                { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },

                { title: ("create_new"),  field: "CREATE_NEW",  type: "boolean", editable: true, group1: "rent_house"},
                { title: ("house_holder"),  field: "HOUSEHOLDER",  type: "", editable: true, group1: "rent_house"},
                { title: ("house_fee"), field: "RENTAL_AMT", editable: true, type: "", format: "###,###,###.##" , group1: "rent_house"},
                { title: ("deposit"), field: "DEPOSIT_AMT", editable: true, type: "", format: "###,###,###.##" , group1: "rent_house"},
                { title: ("payment_dt"), field: "PAYMENT_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT, group1: "rent_house" },
                { title: ("from_dt"), field: "FROM_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT, group1: "rent_house" },
                { title: ("to_dt"), field: "TO_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT , group1: "rent_house"},
                { title: ("remark"),  field: "REMARK",  type: "", editable: true, group1: "rent_house", width: 250},

            ];
        },

        async onSearchRentHouse(p_search) { 
            this.dsoRentHouse.para = p_search;
            this.$refs.idGridRentHouse.onSearch(this.dsoRentHouse);
        },
        
        async onSaveRentHouse(p_search) { 
            this.dsoRentHouse.para = p_search;
            return await this.$refs.idGridRentHouse.onSave(this.dsoRentHouse);
        },
        async onReportRentHouse(reportInfo, p_search) { 

        },

        //tab-history

        async orgchangedRentHouseHis(org_pk, org) {
            if (this.selectedCompanyRentHis != org["TCO_COMPANY_PK"]) {
                this.selectedCompanyRentHis = org["TCO_COMPANY_PK"];
                await this.prepareRentHouseHis();
                this.$refs.idGridRentHouseHis.Clear();
            }
        },

        async prepareRentHouseHis(){
            let parentCodes = [
                'HR0008'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompanyRentHis  );
            this.lstPosTypeRentHis = listCommonCode[0];

            this.headerRentHouseHis = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true , width: 250},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", fixed: true, width: 250},
                { title: ("sex"), field: "SEX", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.sexList } },
                { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },
                { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT },

                { title: ("house_holder"),  field: "HOUSEHOLDER",  type: "", editable: false, group1: "rent_house"},
                { title: ("house_fee"), field: "RENTAL_AMT", editable: false, type: "", format: "###,###,###.##" , group1: "rent_house"},
                { title: ("deposit"), field: "DEPOSIT_AMT", editable: false, type: "", format: "###,###,###.##" , group1: "rent_house"},
                { title: ("payment_dt"), field: "PAYMENT_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT, group1: "rent_house" },
                { title: ("from_dt"), field: "FROM_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT, group1: "rent_house" },
                { title: ("to_dt"), field: "TO_DT", editable: false, type: "date", format: this.curLang.DATE_FORMAT , group1: "rent_house"},
                { title: ("remark"),  field: "REMARK",  type: "", editable: false, group1: "rent_house", width: 250},
            ];
        },

        async onSearchRentHouseHis(p_search) { 
            this.dsoRentHouseHis.para = p_search;
            this.$refs.idGridRentHouseHis.onSearch(this.dsoRentHouseHis);
        },

        async onReportRentHouseHis(reportInfo, p_search) { 

        },
        //================================================================

    },
}

</script>

