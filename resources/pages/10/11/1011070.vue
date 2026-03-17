<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
     <v-row no-gutters class="py-2">
        <v-col cols="12" lg="4" class="px-2" v-show="search_yn">
            <v-row no-gutters class="py-1 px-1">
                <v-col cols="12">
                    <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                </v-col>
            </v-row>
            <v-row no-gutters class="py-1">
                <v-col cols="6" class="px-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
                </v-col>
                <v-col cols="6" class="px-1">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" > </BaseSelect>
                </v-col>
            </v-row>
            <v-row no-gutters class="py-1">
                <v-col cols="6" class="px-1">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType"> </BaseSelect>
                </v-col>
                <v-col cols="6" class="px-1">
                    <table width="100%" cellspacing="0" cellspading="0" >
                        <tr>
                            <td><BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput></td>
                            <td width="25px"><BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="onSearch" /></td>
                        </tr>
                    </table>
                    
                </v-col>
            </v-row>
            <v-col cols="12" class="px-1 py-1">
                    <table width="100%" cellspacing="0" cellspading="0">
                        <tr>
                            <td> <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport"> </BaseSelect></td>
                            <td width="25px"><BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport" v-bind:disabled.sync="isProcessing" /></td>
                        </tr>
                    </table>
            </v-col>
            <v-row>
            <BaseGridView ref="idGrid"
                :editable="false" :headertype="1"
                :height="limitHeight"
                :header="header" :id="'idGrid'"  :customTables="['THR_EMPLOYEE']" :menu_cd="'1011070'" 
                @cellClick="selectedEmp"
          ></BaseGridView>
            </v-row>
        </v-col>
         <v-col cols="12" :lg="search_yn ? 8 : 12" class="px-2">
                     <v-card >
          <v-row no-gutters class="px-2 py-2">
            <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
            <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />
          </v-row>
        </v-card>
             <v-col cols='12' lg="12">
                <v-row no-gutters>
                    <v-col cols='12' lg='3' align='center'>
                    <BasePhoto v-model="data1.PHOTO_PK" readonly  ref="photo"></BasePhoto>
                    </v-col>
                    <v-col cols='12' lg='9'>
                        <v-row class='my-0 py-0'>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <BaseInput :outlined="true" readonly :label="$t('emp_id')" v-model="data1.EMP_ID"></BaseInput>
                            </v-col>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <BaseInput :outlined="true" readonly :label="$t('id_num')" v-model="data1.ID_NUM" ></BaseInput>
                            </v-col>
                        </v-row>
                        <v-row class='my-0 py-0' >
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <v-row no-gutters>
                                    <v-col cols='12' lg="6" class='px-1'>
                                    <BaseDatePicker :outlined="true" null readonly :label="$t('join_dt')" v-model="data1.JOIN_DT"></BaseDatePicker>
                                    </v-col>
                                    <v-col cols='12' lg="6" class='px-1'>
                                    <BaseDatePicker :outlined="true" null readonly :label="$t('left_dt')"  v-model="data1.LEFT_DT" ></BaseDatePicker>
                                    </v-col>
                                </v-row>
                            </v-col>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <BaseSelect  :outlined="true" readonly item-value="CODE" item-text="NAME" v-model="data1.RESIGN_TYPE" :lstData="resignList" :label="$t('resign_type')"> </BaseSelect>
                            </v-col>
                            
                        </v-row>
                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                            <BaseInput :outlined="true" readonly :label="$t('full_name')" v-model="data1.FULL_NAME"></BaseInput>
                            </v-col>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <v-row no-gutters>
                                    <v-col cols='12' lg="6" class='px-1'>
                                <BaseSelect  :outlined="true" readonly item-value="CODE" item-text="NAME" :label="$t('job_type')" v-model="data1.JOB_TYPE" :lstData="jobList"> </BaseSelect>
                                    </v-col>
                                    <v-col cols='12' lg="6" class='px-1'>
                                <BaseSelect  :outlined="true" readonly item-value="CODE" item-text="NAME" :label="$t('pos_type')" v-model="data1.POS_TYPE" :lstData="posList"> </BaseSelect>
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <BaseSelect  :outlined="true" readonly item-value="PK" item-text="TEXT" :label="$t('org')" v-model="data1.TCO_ORG_PK"  :lstData="orgList"> </BaseSelect>
                            </v-col>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                                <v-row no-gutters>
                                    <v-col cols='12' lg="6" class='px-1'>
                                <BaseSelect  :outlined="true" readonly item-value="PK" item-text="TEXT" :label="$t('work_group')" v-model="data1.THR_WG_PK"  :lstData="wgList" > </BaseSelect>
                                    </v-col>
                                    <v-col cols='12' lg="6" class='px-1'>
                                <BaseSelect  :outlined="true" readonly item-value="CODE" item-text="NAME" :label="$t('emp_type')" v-model="data1.EMPLOYEE_TYPE"  :lstData="empTypeList"> </BaseSelect>
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                            <BaseInput :outlined="true" readonly :label="$t('permanent_addr')" v-model="data1.PERMANENT_ADDR" ></BaseInput>
                            </v-col>
                            <v-col cols='12' lg="6" class='mb-0 pb-0'>
                            <BaseInput :outlined="true" readonly :label="$t('present_addr')" v-model="data1.PRESENT_ADDR"></BaseInput>
                            </v-col>
                        </v-row>
                    </v-col>
                
                </v-row>
             </v-col>
            <v-col cols='12' lg="12">
                <BaseTabs>
                    <BaseTab :name="$t('expand1')"> 
                        <!-- <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('PERSONAL')" style="cursor: pointer;">
                            <span>{{ $t('personal') }}</span>
                        </v-card-title> -->
                        <!-- =================================================PERSONAL INFO================================================================== -->
                        <!-- =================================================================================================================================-->
                        <span >
                        <v-row class='my-0 py-0'>
                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('nation')"   :lstData="nationList" v-model="data1.NATION" 
                                 test="commcodeDialog('HR0009', 'nationList')" readonly
                            > </BaseSelect>
                            </v-col>
                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                                <BaseInput :outlined="true"  :clearable="false"  :label="$t('tel')" v-model="data1.TEL" readonly></BaseInput>
                            </v-col>
                            <v-col cols='12' lg='6' class='my-0 pb-0'>
                                <BaseInput :outlined="true"  :clearable="false"  :label="$t('email')" v-model="data1.EMAIL" readonly></BaseInput>
                            </v-col>
                        </v-row>

                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseDatePicker :outlined="true"   mandatory   :label="$t('birth_dt')" :selectMode="false" v-model="data1.BIRTH_DT"  null readonly></BaseDatePicker>
                            </v-col>
                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('place_birth')"   :lstData="birthPlaceList" v-model="data1.PLACE_BIRTH"
                                 test="commcodeDialog('HR0021', 'birthPlaceList')" readonly
                            > </BaseSelect>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0' >
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('gender')"   :lstData="genderList" v-model="data1.SEX" readonly> </BaseSelect>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('marital_status')"   :lstData="marriedList" v-model="data1.MARRIED_YN" readonly> </BaseSelect>
                            </v-col>
                        </v-row>

                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('person_id')" v-model="data1.PERSON_ID" readonly></BaseInput>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseDatePicker :outlined="true"      :label="$t('issue_dt')" v-model="data1.ISSUE_DT" null readonly></BaseDatePicker>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('place_per_id')"   :lstData="placeIDList" v-model="data1.PLACE_PER_ID" 
                                 test="commcodeDialog('HR0014', 'placeIDList')"  readonly
                            > </BaseSelect>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('native_country')"   :lstData="nativeCountryList" v-model="data1.NATIVE_COUNTRY" 
                                 test="commcodeDialog('HR0021', 'nativeCountryList')" readonly
                            > </BaseSelect>
                            </v-col>
                        </v-row>

                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('citizen_id')" v-model="data1.CITIZEN_ID" readonly></BaseInput>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseDatePicker :outlined="true"      :label="$t('citizen_dt')" v-model="data1.CITIZEN_DT" null readonly></BaseDatePicker>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('citizen_place')"   :lstData="placeCitizenList" v-model="data1.CITIZEN_PLACE" 
                                 test="commcodeDialog('HR0014', 'placeCitizenList')" readonly
                            > </BaseSelect>
                            </v-col>

                            <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseDatePicker :outlined="true"      :label="$t('citizen_expire_dt')" v-model="data1.CITIZEN_DT_EXPIRE" null readonly></BaseDatePicker>
                            </v-col>
                        </v-row>



                        <v-row class='my-0 py-0'>

                            <v-col cols='12' lg='3'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('edu_type')"   :lstData="eduList" v-model="data1.EDU_TYPE" 
                                 test="commcodeDialog('HR0011', 'eduList')" readonly
                            > </BaseSelect>
                            </v-col>

                            <!-- <v-col cols='12' lg='3'  >
                            <BaseSelect :outlined="true" null     
                                item-value="CODE" item-text="NAME" :lstData="degreeList" 
                                :label="$t('degree_type')" 
                                :value="data['DEGREE_TYPE']" @input="data['DEGREE_TYPE'] = $event" 
                                 test="commcodeDialog('HR0160', 'degreeList')" 
                                > </BaseSelect>
                            </v-col> -->

                            <v-col cols='12' lg='3'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('relig_type')"   :lstData="religList" v-model="data1.RELIG_TYPE" 
                                 test="commcodeDialog('HR0016', 'religList')" readonly
                            > </BaseSelect>
                            </v-col>

                            <v-col cols='12' lg='3'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('ethnic_type')"   :lstData="ethnicList" v-model="data1.ETHNIC_TYPE" 
                                 test="commcodeDialog('HR0015', 'ethnicList')" readonly
                            > </BaseSelect>
                            </v-col>
                        </v-row>

                        </span>
                    </BaseTab>
                    <BaseTab :name="$t('experience')" >
                        <BaseGridView :headertype="1" ref='idGridEXP'  :height="400" :header="headerEXP" :editable="false"></BaseGridView>
                    </BaseTab>
                    <BaseTab :name="$t('education')" >
                        <BaseGridView :headertype="1" ref='idGridEDU' 
                        :height="400" :header="headerEDU" :editable="false"
                        ></BaseGridView>
                    </BaseTab>

                    <BaseTab :name="$t('other_information')" >
                        <BaseGridView :headertype="1" ref='idGridOTHER' 
                        :height="400" :header="headerOTHER" :editable="false"
                        ></BaseGridView>
                    </BaseTab>
                </BaseTabs>     
            </v-col>
         </v-col>

     </v-row>
  </v-container>  
</template>

<script>
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            HROrg,
        },

        data: () => ({
            selectedCompany:null,
            salary_security:false,
            selectedOrg:null,
            selectedEmployeeType: 'ALL',
            selectedNation: 'ALL',
            searchText:'',
            selectedStatus: 'A',
            selectedEmpPk:null,
            search_yn: true,

            lstOrg:[], 
            nationList:[],
            statusList:[],
            employeeTypeList: [],
            allowanceList: [], // HR0019
            header:[], // employee

            data1: {},
            resignList:[],
            costkindList:[],
            salaryStandardFix:[],
            allowanceList:[],
            orgList:[],
            wgList:[],
            empTypeList:[],
            posList:[],
            jobList:[],
            birthPlaceList:[],
            genderList:[],
            marriedList:[],
            placeIDList:[],
            placeCitizenList:[],
            nationList:[],
            eduList:[],
            ethnicList:[],
            religList:[],
            nativeCountryList:[],

            showExp:true,
            headerEXP:[],
            headerEDU:[],
            headerOTHER:[],

            report1: [],
            selectedReport: '',

            dsoEmp:{
                type: 'grid',
                selpro: 'hr_sel_1011070_grid_manage',
            },
            dsoexpand2:{                
                type: 'grid',
                selpro: 'hr_sel_1011015_exp',
            },
            dsoEDU: {
                type: 'grid',
                selpro: 'hr_sel_1011015_edu',
            },

            dsoOTHER: {
                type: 'grid',
                selpro: 'hr_sel_1011015_OTHER',
            },
            dsoEXP: {
                type: 'grid',
                selpro: 'hr_sel_1011015_EXP',
            },

            dsoGetEmployee: {
                type: 'grid',
                selpro: 'hr_sel_1011010_main_emp',
            },
            
        }),

        watch:{
            
        },

        created() {
            this.createHeader();
            this.reportjs = require("./js/1011070.js");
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
        },

        methods: {
            async createHeader() {
                this.prepareCommonData();
            },
            async prepareCommonData(){
                this.lstOrg = await this._getOrgByUser(this.user.PK);
                this.salary_security = await this._getSalarySecurity(this.user.PK);
                this.orgchanged();
            },
          

            onDisplayTab(obj){
                switch(obj){
                case "EXP":  {  this.showExp  = !this.showExp; break; }

                }
            },
            async orgchanged(org_pk, org){
                 if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                 this.selectedCompany = org["TCO_COMPANY_PK"];
                    this.orgList = await this._getOrgByUser(this.user.PK);
                    this.wgList =  await this._getWorkGroup(this.selectedCompany);

                    this.report1 = await this.reportList(this);
                    let parentCodes = [
                        "HR0017", "HR0008", "HR0010", "HR0021", "HR0007", "HR0252", "HR0014"
                    , "HR0009", "HR0011", "HR0015", "HR0016", "HR0021", "HR0002", "HR0001"
                    , "HR0030", "HR0056", "HR0023", "HR0040", "HR0020", "HR0116", "HR0092","HR0022"

                    ] ;
                    let parentCodes2 = [
                        "HR0093", "HR0019", "HR0006", "HR0004"
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
                    let listCommonCode2 = await this._getCommonCode2( parentCodes2,   this.selectedCompany  );
                   
                    let maritals = [
                        { CODE: "N", NAME: this.$t("single")},
                        { CODE: "Y", NAME: this.$t("married")},
                        { CODE: "D", NAME: this.$t("divorced")},
                    ]
                    
                    this.empTypeList = listCommonCode[0];
                    this.posList = listCommonCode[1];
                    this.jobList = listCommonCode[2];
                    this.birthPlaceList = listCommonCode[3];
                    this.genderList = listCommonCode[4];
                    this.marriedList = maritals;
                    this.placeIDList = listCommonCode[6];
                    try {
                        this.placeIDList = listCommonCode[6].filter( q => q.NUM1 != 1);
                    } catch {}

                    try {
                        this.placeCitizenList = listCommonCode[6].filter( q => q.NUM1 == 1);
                    } catch {}
                    
                    this.nationList = listCommonCode[7];
                    this.eduList = listCommonCode[8];
                    this.ethnicList = listCommonCode[9];
                    this.religList = listCommonCode[10];
                    this.nativeCountryList = listCommonCode[11];
                    this.probList = listCommonCode[12];
                    this.contractList = listCommonCode[13];
                    this.salPeriodList = listCommonCode[14];
                    this.salTypeList = listCommonCode[15];
                    this.payTypeList = listCommonCode[16];
                    this.moneyKindList = listCommonCode[17];
                    this.bankTypeList = listCommonCode[18];
                    this.bankBranchList = listCommonCode[19];
                    this.costgroupList = listCommonCode[20];
                    this.statusList = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[21]] ;

                    this.costkindList = listCommonCode2[0];
                    this.allowanceList = listCommonCode2[1];
                    this.salaryStandardFix = listCommonCode2[2];
                    this.resignList = listCommonCode2[3];

                    this.resignList.push({CODE: "", NAME: " "});

                    this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
                    this.employeeTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
                    this.salary_security = await this._getSalarySecurity(this.user.PK);
                    try {
                    const aleIDX = this.salaryStandardFix.findIndex(x => x.CODE === "05");
                    if(aleIDX >=0) {
                        this.data1.ALE_DAY_IN_YEAR =  this.salaryStandardFix[aleIDX].NUM1 ?  this.salaryStandardFix[aleIDX].NUM1 : 12;
                    }
                    }
                    catch (e) {
                    
                    }
                    this.header = [
                        { title: ("tco_org_pk" ) , field:"TCO_ORG_PK", editable: false  , type: "list" , datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                        { title: ("emp_id") , field:"EMP_ID", editable: false  , type: ""},
                        { title: ("full_name"), field: "FULL_NAME", editable: true, type: "" },
                        { title: ("join_dt") , field:"JOIN_DT", editable: false  , type: "date" },
                    ];
                    this.headerEXP = [
                        { title: ("com_nm"),  field: "COM_NM",  editable: true, type: "", width: 200},
                        { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
                        { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
                        { title: ("position"),  field: "POSITION",  editable: true, type: "", width: 200},
                        { title: ("duties"),  field: "DUTIES",  editable: true, type: "", width: 200},
                        { title: ("reason_left"),  field: "REASON_LEFT",  editable: true, type: "", width: 200},
                        { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
                    ];
                    this.headerEDU = [
                        { title: ("e_name"),  field: "E_NAME",  editable: true, type: "", width: 200},
                        { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
                        { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
                        { title: ("major"),  field: "MAJOR",  editable: true, type: "", width: 200},
                        { title: ("result"),  field: "RESULT",  editable: true, type: "", width: 200},
                        { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
                    ];

                    this.headerOTHER = [
                        { title: ("note_1"),  field: "NOTE_1",  editable: true, type: "", width: 200},
                        { title: ("note_2"),  field: "NOTE_2",  editable: true, type: "", width: 200},
                        { title: ("note_3"),  field: "NOTE_3",  editable: true, type: "", width: 200},
                        { title: ("note_4"),  field: "NOTE_4",  editable: true, type: "", width: 200},
                        { title: ("note_5"),  field: "NOTE_5",  editable: true, type: "", width: 200},
                    ];
                }
            }, 
            
          
            async selectedEmp(data){
                if(data.data) {
                    this.$nextTick(async () => {
                        this.dsoGetEmployee.para = [data.data.PK];
                        let result = await this._dsoCall(this.dsoGetEmployee, 'select', false);
                        if(result) {
                            this.data1 = {...result[0]};
                        } else {
                            this.dsoGetEmployee.selpro = "hr_sel_1011015_main_emp";
                            result = await this._dsoCall(this.dsoGetEmployee, 'select', false);
                            if(result) {
                                this.data1 = {...result[0]};
                            }
                        }
                        await this.onSearchEXP();
                        await this.onSearchEDU();
                        await this.onSearchOTHER();
                    });
                }
            },

            async onReport(){
                this.isPrinting = true;
                let reportInfo = this.report1.find( q => q["CODE"] == this.selectedReport);
                let selectedData = this.$refs.idGrid.onSelectedData();
                if(selectedData) {
                    selectedData = !Array.isArray(selectedData) ?  [selectedData] : selectedData;
                    let empPKs = selectedData.map(q => q["PK"]);
                    await this.print(this, reportInfo, empPKs);
                }
                this.isPrinting = false;
            },

            async onSearch(){
                this.selectedEmpPk = null;
                let para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText];
                this.dsoEmp.para = para;
                this.$refs.idGrid.onSearch(this.dsoEmp);
            },
            async onSearchEXP(){
                this.dsoEXP.para = [this.data1.PK];
                this.$refs.idGridEXP.onSearch(this.dsoEXP);
            },

            async onSearchEDU(){
                this.dsoEDU.para =  [this.data1.PK];
                this.$refs.idGridEDU.onSearch(this.dsoEDU);
            },

            async onSearchOTHER(){
                this.dsoOTHER.para =  [this.data1.PK];
                this.$refs.idGridOTHER.onSearch(this.dsoOTHER);
            },
        }

    }

</script>
<style scoped>
    div[null] :deep() div.v-input__slot {
        background-color: rgb(236, 231, 231) !important;
    }
    div[readonly="readonly"] :deep() div.v-input__slot {
        background-color: rgb(236, 231, 231) !important;
    }
</style>
