<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <BaseTabs>
        <BaseTab :name="$t('short_term')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter"
                    @onsearch="onSearch" :buttons="['search']"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('absence_type')"
                        :items="lstAbsenceType" v-model="selectedAbsenceType"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                   <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('type')"
                        :items="lstType" v-model="selectedType"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                   
                </v-col>

            </v-row>

            <v-row>
                <hr-grid ref='idGrid'  :height="limitHeight" :header="header" :editable="false" :multiselect="true"    ></hr-grid>
            </v-row>

        </BaseTab>

        <BaseTab :name="$t('long_term')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter2"
                    @onsearch="onSearch2" :buttons="['search']"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('absence_type')"
                        :items="lstAbsenceType" v-model="selectedAbsenceType2"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                   <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('type')"
                        :items="lstType" v-model="selectedType2"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate2" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate2" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                   
                </v-col>

            </v-row>

            <v-row>
                <hr-grid ref='idGrid2'  :height="limitHeight" :header="header2" :editable="false" :multiselect="true"    ></hr-grid>
            </v-row>

        </BaseTab>

        <BaseTab :name="$t('summary')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter3"
                    @onsearch="onSearch3" :buttons="['search']"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('absence_type')"
                        :items="lstAbsenceType" v-model="selectedAbsenceType3"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                   <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('type')"
                        :items="lstType" v-model="selectedType3"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate3" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate3" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                   
                </v-col>

            </v-row>

            <v-row>
                <hr-grid ref='idGrid3'  :height="limitHeight" :header="header3" :editable="false" :multiselect="true"    ></hr-grid>
            </v-row>

        </BaseTab>
        
    </BaseTabs>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
        lstAbsenceType: [],
        lstType:[],
        lstOrg:[],
        header:[],
        header2:[],
        header3:[],

        selectedAbsenceType: "ALL",
        selectedAbsenceType2: "ALL",
        selectedAbsenceType3: "ALL",

        selectedType: "ALL",
        selectedType2: "ALL",
        selectedType3: "ALL",

        selectedFromDate:null,
        selectedToDate: null,

        selectedFromDate2:null,
        selectedToDate2: null,

        selectedFromDate3:null,
        selectedToDate3: null,
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 3*2 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },


   
    methods: {
      
        async prepareCommonData(){
            let parentCodes = [
                "HR0003"
            ] ;
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
            this.lstAbsenceType = listCommonCode[0];
            this.lstAbsenceType.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.lstType = [
                { CODE: "1", NAME: this.$t("company_pay") },
                { CODE: "2", NAME: this.$t("company_unpay") },
                { CODE: "3", NAME: this.$t("insurance_pay") },
                { CODE: "4", NAME: this.$t("insurance_unpay") },
                { CODE: "5", NAME: this.$t("permission") },
                { CODE: "6", NAME: this.$t("non_permission") },
                { CODE: "ALL", NAME: this.$t("select_all") },
            ]


        },

        async createHeader(){

            await this.prepareCommonData();

            this.header = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                { title: this.$t("thr_ws_pk" )     , field:"THR_WS_PK"          , editable: false  , type: ""},
                { title: this.$t("absence_type" )  , field:"ABSENCE_TYPE"       , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstAbsenceType}, width:200},
                { title: this.$t("absence_dt" )      , field:"ABSENCE_DT"        , editable: false  , type: "date"},
                { title: this.$t("absence_time" )  , field:"ABSENCE_TIME"       , editable: false  , type: ""},
                { title: this.$t("company_pay" )  , field:"COMPANY_PAY"       , editable: false  , type: "boolean"},
                { title: this.$t("company_rate" )  , field:"COMPANY_RATE"       , editable: false  , type: ""},
                { title: this.$t("insurance_pay" )  , field:"INSURANCE_PAY"       , editable: false  , type: "boolean"},
                { title: this.$t("insurance_rate" )  , field:"INSURANCE_RATE"       , editable: false  , type: ""},
                { title: this.$t("remark" )         , field:"REMARK"            , editable: false  , type: ""},
            ];


            this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                { title: this.$t("absence_type" )  , field:"ABSENCE_TYPE"       , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstAbsenceType}, width:200},
                { title: this.$t("absence_from_dt" )      , field:"ABSENCE_FROM_DT"        , editable: false  , type: "date"},
                { title: this.$t("absence_to_dt" )      , field:"ABSENCE_TO_DT"        , editable: false  , type: "date"},
                { title: this.$t("absence_to_dt2" )      , field:"ABSENCE_TO_DT2"        , editable: false  , type: "date"},
                { title: this.$t("remark" )         , field:"REMARK"            , editable: false  , type: ""},
            ];

            this.header3 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                { title: this.$t("absence_type" )  , field:"ABSENCE_TYPE"       , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstAbsenceType}, width:200},
                { title: this.$t("absence_from_dt" )      , field:"ABSENCE_FROM_DT"        , editable: false  , type: "date"},
                { title: this.$t("absence_to_dt" )      , field:"ABSENCE_TO_DT"        , editable: false  , type: "date"},
                { title: this.$t("days" )           , field:"DAYS"        , editable: false  , type: ""},
                //{ title: this.$t("remark" )           , field:"REMARK"        , editable: false  , type: ""},
            ];
           
        },


        async onSearch(p_search) {
            let pa = p_search;
            pa.push(this.selectedAbsenceType);
            pa.push(this.selectedType);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);
            

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210050_short',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },


        async onSearch2(p_search) {
            let pa = p_search;
            pa.push(this.selectedAbsenceType2);
            pa.push(this.selectedType2);
            pa.push(this.selectedFromDate2);
            pa.push(this.selectedToDate2);
            

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210050_long',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },

        async onSearch3(p_search) {
            let pa = p_search;
            pa.push(this.selectedAbsenceType3);
            pa.push(this.selectedType3);
            pa.push(this.selectedFromDate3);
            pa.push(this.selectedToDate3);
            

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210050_summary',
                para: pa
            }

            this.$refs.idGrid3.onSearch(dso);
        },
    } 


  }
</script>
