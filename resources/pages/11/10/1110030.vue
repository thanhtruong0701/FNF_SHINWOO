<template>
<div>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <BaseTabs ref="tabs">
        <BaseTab :name="$t('management')">
            <v-row class="px-4 py-1" justify="center" align="center">

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                        <BaseButton btn_type="icon" icon_type="menu" :btn_text="$t('org_list')"  @onclick="openOrgList" />
                        <BaseSelect :label="$t('ORGANIZATION')" :outlined="true" v-model="selectedOrg" :lstData="orgList"  item-text="TEXT" item-value="PK" style="width: 80%!important"/>    
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :label="$t('COMPANY')" :outlined="true" v-model="selectedCompany" :lstData="companySelectList"  item-text="NAME" item-value="PK" />   
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :label="$t('status')" :outlined="true" v-model="selectedStatus" :lstData="statusList"  item-text="NAME" item-value="CODE" /> 
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="onSearch" v-bind:disabled.sync="isProcessing"  />
                        <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')"      @onclick="onProcessConfirm('SAVE')" v-bind:disabled.sync="isProcessing" />
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')"      @onclick="onPrint" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseInput :outlined="true" :label="$t('visitor_id_name')" v-model="selectedVisitorID" class="white" @keyPressEnter="onSearch" />
                </v-col>
                
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters >
                    <v-col lg="6" class="px-1"> <BaseSelect :label="$t('vaccine_status')" :outlined="true" v-model="selectedVaccineStatus" :lstData="vaccineStatusList"  item-text="NAME" item-value="CODE" /> </v-col>
                        <v-col lg="6" class="px-1"> <BaseSelect :label="$t('pcr_status')" :outlined="true" v-model="selectedPCRStatus" :lstData="pcrStatusList"  item-text="NAME" item-value="CODE" /> </v-col>
                    </v-row>
                </v-col>
                
                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedBeginFromDate" outlined  :label="$t('begin_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedBeginToDate" outlined  :label="$t('begin_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedEndFromDate" outlined  :label="$t('end_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedEndToDate" outlined  :label="$t('end_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                
            </v-row>
            
            <v-row no-gutters>
                <v-spacer></v-spacer>
                <BaseButton btn_type="icon" icon_type="right" :btn_text="$t('show_pcr_history')" v-if="isHidePCRHis" @onclick="isHidePCRHis=false"  />
                <BaseButton btn_type="icon" icon_type="left" :btn_text="$t('hide_pcr_history')" v-else  @onclick="isHidePCRHis=true"  />
            </v-row>

            <v-row no-gutters>
                <v-col cols="12" :lg="isHidePCRHis ? 12 : 8">
                    <hr-grid ref='idGrid'
                        :editable="true" 
                        :height="limitHeight"
                        :header="header"  
                        :menu_context="true"
                        @view-attach="onViewPCR"
                        @onCellChanged="cellChanged"
                        @onCellDblClick="cellDbClick"
                        @cellClick="cellClick"
                        :isAttach="true"
                    />
                </v-col>

                <v-col cols="12" :lg="isHidePCRHis ? 0 : 4" class="px-2" v-show="!isHidePCRHis">
                    <hr-grid ref='idGridPCRHis'
                        :editable="true" 
                        :height="limitHeight"
                        :header="headerPCRHis"  
                        :menu_context="true"
                        @view-attach="onViewPCR"
                        :isAttach="true"
                    />
                </v-col>

                
            </v-row>
        </BaseTab>

        <BaseTab :name="$t('pcr_hisory')">

            <v-row class="px-4 py-1" justify="center" align="center">

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                        <BaseButton btn_type="icon" icon_type="menu" :btn_text="$t('org_list')"  @onclick="openOrgList" />
                        <BaseSelect :label="$t('ORGANIZATION')" :outlined="true" v-model="selectedOrg2" :lstData="orgList"  item-text="TEXT" item-value="PK" style="width: 80%!important"/>    
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :label="$t('COMPANY')" :outlined="true" v-model="selectedCompany2" :lstData="companySelectList"  item-text="NAME" item-value="PK" />   
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :label="$t('status')" :outlined="true" v-model="selectedStatus2" :lstData="statusList"  item-text="NAME" item-value="CODE" /> 
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="onSearch2" v-bind:disabled.sync="isProcessing"  />
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')"      @onclick="onPrint2" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseInput :outlined="true" :label="$t('visitor_id_name')" v-model="selectedVisitorID2" class="white" @keyPressEnter="onSearch" />
                </v-col>
                
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters >
                    <v-col lg="6" class="px-1"> <BaseSelect :label="$t('vaccine_status')" :outlined="true" v-model="selectedVaccineStatus2" :lstData="vaccineStatusList"  item-text="NAME" item-value="CODE" /> </v-col>
                        <v-col lg="6" class="px-1"> <BaseSelect :label="$t('pcr_status')" :outlined="true" v-model="selectedPCRStatus2" :lstData="pcrStatusList"  item-text="NAME" item-value="CODE" /> </v-col>
                    </v-row>
                </v-col>
                
                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedBeginFromDate2" outlined  :label="$t('begin_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedBeginToDate2" outlined  :label="$t('begin_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedEndFromDate2" outlined  :label="$t('end_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedEndToDate2" outlined  :label="$t('end_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>
                
            </v-row>

            <v-row no-gutters>
                <hr-grid ref='idGridPCR'
                    :editable="true" 
                    :height="limitHeight"
                    :header="headerPCR"  
                    :menu_context="true"
                    @view-attach="onViewPCR"
                    :isAttach="true"
                />
            </v-row>

        </BaseTab>

      </BaseTabs>

      

    


    <v-dialog v-model="img_dialog" persistent max-width="800">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2 px-2">
                <span>{{ $t("View File", "common") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false"  />
            </v-card-title>
            <v-container fluid>
                <v-row no-gutters align="center" justify="space-between">
                <v-col cols="12">
                    <v-card flat height="700" class="overflow-y-overlay">
                        <v-container fluid="">
                            <img :src="img_dialog_url" width="750" />
                        </v-container>
                    </v-card>
                </v-col>
                </v-row>
            </v-container>
        </v-card>
    </v-dialog>

    <v-file-input
        ref="refFilePCR"
        prepend-icon="mdi-paperclip"
        :label="$t('attach_file')"
        @change="changeFilePCR"
        v-model="photoPCRVal.file"
        v-show="false"
    ></v-file-input>


    <OrganizationDialog ref="orgDialog" :height="popUpHeight" @callback="callbackOrg"></OrganizationDialog>
  </v-container>  
  </div>
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      OrganizationDialog
    },

    data: () => ({
        orgList:[],
        companySelectList:[],
        companySelectGrid:[],
        statusList:[],
        statusGrid:[],
        vaccineStatusList:[],
        vaccineStatusGrid:[],
        vaccineTypeGrid:[],
        pcrStatusList:[],
        pcrStatusGrid:[],
        nationList:[],
        genderList:[],
        header:[],
        headerPCR:[],
        headerPCRHis:[],
        pcr_bk:[],

        actionProcess:null,
        selectedOrg:null,
        selectedCompany:null,
        selectedStatus:'ALL',
        selectedVisitorID:null,
        selectedBeginFromDate:null,
        selectedBeginToDate:null,
        selectedEndFromDate:null,
        selectedEndToDate:null,
        selectedVaccineStatus:'ALL',
        selectedPCRStatus:'ALL',

        selectedOrg2:null,
        selectedCompany2:null,
        selectedStatus2:'ALL',
        selectedVisitorID2:null,
        selectedBeginFromDate2:null,
        selectedBeginToDate2:null,
        selectedEndFromDate2:null,
        selectedEndToDate2:null,
        selectedVaccineStatus2:'ALL',
        selectedPCRStatus2:'ALL',

        img_dialog: false,
        img_dialog_url: "",
        isHidePCRHis:true,

        photoPCRVal: {
            file: null,
            proc: "SYS_UPD_FILE",
            folder: "File",
            tes_file_pk: 0,
            table_name: "TVS_FILE_ATTACHMENT",
        },
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight*3/4 - 20 },
      popUpHeight() {
          return Math.floor((this.formContainerHeight*50)/100)
      }
    },

    created() {
      //this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },


   
    methods: {
        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.orgList.map( q => {
                q["PK"] = Number(q["PK"]);
            })

            await this.getListCompany();

            this.statusList = [
                { CODE: 'ALL' , NAME: this.$t("select_all") },
                { CODE: 'A' , NAME: this.$t("ACTIVE") },
                { CODE: 'R' , NAME: this.$t("IN_ACTIVE") },
            ];

            this.statusGrid = [
                { CODE: 'A' , NAME: this.$t("ACTIVE") },
                { CODE: 'R' , NAME: this.$t("IN_ACTIVE") },
            ];

            let parentCodes = [
                "HR0009", "HR0007", "HR0255", "HR0256", "HR0257"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

            this.nationList = listCommonCode[0];
            this.genderList = listCommonCode[1];

            this.vaccineStatusList = listCommonCode[2];
            this.vaccineStatusGrid = [...this.vaccineStatusList];
            this.vaccineStatusList.unshift( { CODE: 'ALL' , NAME: this.$t("select_all") } );

            this.vaccineTypeGrid = listCommonCode[3];

            this.pcrStatusList = listCommonCode[4];
            this.pcrStatusGrid = [...this.pcrStatusList];
            this.pcrStatusList.unshift( { CODE: 'ALL' , NAME: this.$t("select_all") } )
        },

        async createHeader(){
            await this.prepareCommonData();

            this.header = [
                { title: this.$t("TVS_COMPANY" )    , field:"TVS_COMPANY_PK"    , editable: false  , fixed: true, type: "list", datasource: { KEY: 'PK', VALUE:'NAME', data: this.companySelectGrid}, width: 150},
                { title: this.$t("ORGANIZATION" )    , field:"TCO_ORG_PK"    , editable: false  , fixed: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgList}, width: 150},
                { title: this.$t("VISITOR_ID" )     , field:"VISITOR_ID"        , editable: false  , type: "", fixed: true},

                { title: this.$t("VISITOR_NAME" )   , field:"VISITOR_NAME"      , editable: true  , type: ""},
                { title: this.$t("POSITION" )       , field:"POSITION"          , editable: true  , type: ""},
                { title: this.$t("STATUS" )         , field:"STATUS"            , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.statusGrid}},
                { title: this.$t("IN_ACTIVE_DT" )   , field:"IN_ACTIVE_DT"      , editable: true  , type: "date"},

                { title: this.$t("VACCINE_STATUS" ) , field:"VACCINE_STATUS"    , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.vaccineStatusGrid}, group1: this.$t("vaccine_management")},
                { title: this.$t("VACCINE_TYPE" )   , field:"VACCINE_TYPE"      , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.vaccineTypeGrid}, group1: this.$t("vaccine_management") },

                { title: this.$t("PCR_NEW" )        , field:"PCR_NEW"           , editable: true  , type: "boolean", group1: this.$t("vaccine_management")},
                { title: this.$t("TIMES" )          , field:"PCR_TIMES"           , editable: false  , type: "", group1: this.$t("vaccine_management")},
                { title: this.$t("PCR_STATUS" )     , field:"PCR_STATUS"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.pcrStatusGrid}, group1: this.$t("vaccine_management")},
                { title: this.$t("PCR_DT" )         , field:"PCR_DT"            , editable: true  , type: "date", group1: this.$t("vaccine_management")},
                { title: this.$t("PCR_EXPIRE_DT" )  , field:"PCR_EXPIRE_DT"     , editable: false  , type: "date", group1: this.$t("vaccine_management")},
                { title: this.$t("PCR_ATTACH_FILE")  , field:"PCR_ATTACH_FILE"       , editable: false  , type: "", width: 200, group1: this.$t("vaccine_management")},
                

                { title: this.$t("PERSONAL_ID" )    , field:"PERSONAL_ID"       , editable: true  , type: ""},
                { title: this.$t("NATION" )         , field:"NATION"            , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.nationList}},
                { title: this.$t("GENDER" )         , field:"SEX"               , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.genderList}},
                { title: this.$t("PERMANENT_ADDR" ) , field:"PERMANENT_ADDR"    , editable: true  , type: ""},
                { title: this.$t("CURRENT_ADDR" )   , field:"CURRENT_ADDR"      , editable: true  , type: ""},
                { title: this.$t("BEGIN_DT" )       , field:"BEGIN_DT"          , editable: true  , type: "date"},
                { title: this.$t("END_DT" )         , field:"END_DT"            , editable: true  , type: "date"},
                { title: this.$t("TEL" )            , field:"TEL"               , editable: true  , type: ""},
                { title: this.$t("EMAIL" )          , field:"EMAIL"             , editable: true  , type: ""},
                { title: this.$t("REMARK" )         , field:"REMARK"            , editable: true  , type: ""},

            ];

            this.headerPCR = [
                { title: this.$t("TVS_COMPANY" )    , field:"TVS_COMPANY_PK"    , editable: false  , fixed: true, type: "list", datasource: { KEY: 'PK', VALUE:'NAME', data: this.companySelectGrid}, width: 150},
                { title: this.$t("ORGANIZATION" )    , field:"TCO_ORG_PK"    , editable: false  , fixed: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgList}, width: 150},
                { title: this.$t("VISITOR_ID" )     , field:"VISITOR_ID"        , editable: false  , type: "", fixed: true},

                { title: this.$t("VISITOR_NAME" )   , field:"VISITOR_NAME"      , editable: true  , type: ""},
                { title: this.$t("pcr_status"      )    , field:"PCR_STATUS"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.pcrStatusGrid}, width: 70 },
                { title: this.$t("PCR_DATE"      )      , field:"PCR_DT"            , editable: true  , type: "date"},
                { title: this.$t("PCR_EXPIRE_DATE" )    , field:"PCR_EXPIRE_DT"     , editable: false  , type: "date"},
                { title: this.$t("ATTACH_FILE" )        , field:"ATTACH_FILE"       , editable: false  , type: "", width: 200},
                { title: this.$t("FILE_SIZE"      )     , field:"FILE_SIZE"         , editable: false , type: "", width: 70},
                { title: this.$t("UPLOAD_DATE"      )   , field:"UPLOAD_DATE"       , editable: false , type: "", width: 120},
                { title: this.$t("TIMES"      )          , field:"TIMES"              , editable: false , type: "", width: 70},
                { title: this.$t("REMARK"      )        , field:"REMARK"            , editable: true  , type: "", width: 400},
            ];

            this.headerPCRHis = [
                { title: this.$t("pcr_status"      )    , field:"PCR_STATUS"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.pcrStatusGrid}, width: 70 },
                { title: this.$t("PCR_DATE"      )      , field:"PCR_DT"            , editable: true  , type: "date"},
                { title: this.$t("PCR_EXPIRE_DATE" )    , field:"PCR_EXPIRE_DT"     , editable: false  , type: "date"},
                { title: this.$t("ATTACH_FILE" )        , field:"ATTACH_FILE"       , editable: false  , type: "", width: 200},
                { title: this.$t("FILE_SIZE"      )     , field:"FILE_SIZE"         , editable: false , type: "", width: 70},
                { title: this.$t("UPLOAD_DATE"      )   , field:"UPLOAD_DATE"       , editable: false , type: "", width: 120},
                { title: this.$t("TIMES"      )          , field:"TIMES"              , editable: false , type: "", width: 70},
                { title: this.$t("REMARK"      )        , field:"REMARK"            , editable: true  , type: "", width: 400},
            ];

        },

        async getListCompany() {
            const dso2 = {
                type: 'grid',
                selpro: 'VS_sel_1110020_sel_comp',
                para: null,
            }

            const result2 = await this._dsoCall(dso2, 'select', false)

            if(result2) {
                this.companySelectList = result2;
                this.companySelectGrid = [...result2];
                this.companySelectList.unshift({ PK:'ALL', NAME:this.$t("select_all") })
            } 
        },

        async onProcessConfirm(action){

            this.actionProcess = action;
            let promise = Swal.fire({
                icon: 'question',
                title: this.$t(`do_you_want_to_${action.toLowerCase()}`) ,
                showCancelButton: true,
                confirmButtonText: this.$t("yes"),
                cancelButtonText: this.$t("no")
            }).then((result) => {
                if (result.isConfirmed) {
                    this.onProcess();
                } 
            });

            await promise;
        },


        onProcess(){
           
            if(this.actionProcess === 'SAVE')
            {
                this.onSave();
            }

        },


        openOrgList(){
            this.$refs.orgDialog.dialogIsShow = true;
        },

        callbackOrg(data) {
            let activeTab = this.$refs.tabs.getActiveTabIndex();

            if(data && activeTab == 0) {
                this.selectedOrg = data.PK;
            }
            if(data && activeTab == 1) {
                this.selectedOrg2 = data.PK;
            }
        },

        cellChanged(column, data){
            if(column == "PCR_NEW" && data) {
                let TVS_VISITOR_PKs = this.pcr_bk.map( q => q["TVS_VISITOR_PK"]);
                if(data["PCR_NEW"]== 'Y') {
                    let pcr = { 
                        TVS_VISITOR_PK: data.PK,
                        PCR_STATUS: data.PCR_STATUS,
                        PCR_DT: data.PCR_DT,
                        PCR_EXPIRE_DT: data.PCR_EXPIRE_DT,
                        PCR_ATTACH_FILE: data.PCR_ATTACH_FILE,
                        TVS_FILE_ATTACHMENT_PK: data.TVS_FILE_ATTACHMENT_PK
                    };

                    if(TVS_VISITOR_PKs.findIndex( q => q ==data.PK) < 0) {
                        this.pcr_bk.push(pcr);
                    } 

                    this.$refs.idGrid.onSet("PCR_STATUS", null);
                    this.$refs.idGrid.onSet("PCR_DT", null);
                    this.$refs.idGrid.onSet("PCR_EXPIRE_DT", null);
                    this.$refs.idGrid.onSet("PCR_ATTACH_FILE", null);
                    this.$refs.idGrid.onSet("TVS_FILE_ATTACHMENT_PK", null);
                } else {
                    let bkIdx = TVS_VISITOR_PKs.findIndex( q => q ==data.PK);
                    if(bkIdx >= 0) {
                        let bk = this.pcr_bk[bkIdx];

                        this.$refs.idGrid.onSet("PCR_STATUS", bk.PCR_STATUS);
                        this.$refs.idGrid.onSet("PCR_DT", bk.PCR_DT);
                        this.$refs.idGrid.onSet("PCR_EXPIRE_DT", bk.PCR_EXPIRE_DT);
                        this.$refs.idGrid.onSet("PCR_ATTACH_FILE", bk.PCR_ATTACH_FILE);
                        this.$refs.idGrid.onSet("TVS_FILE_ATTACHMENT_PK", bk.TVS_FILE_ATTACHMENT_PK);
                    } 
                }
                
            }
        },

        cellClick(data,column) {
            if(!this.isHidePCRHis) {
                let pa = [this.selectedOrg2, this.selectedCompany2, this.selectedStatus2, this.selectedVisitorID2, this.selectedVaccineStatus2, this.selectedPCRStatus2, this.selectedBeginFromDate2, this.selectedBeginToDate2, this.selectedEndFromDate2, this.selectedEndToDate2, data.PK];
                this.pcr_bk = [];
                const dso = {
                    type: 'grid',
                    selpro: 'hr_sel_1110030_grid_pcr_his',
                    para: pa
                }

                this.$refs.idGridPCRHis.onSearch(dso);

            }
        },

        cellDbClick(column, datas ){
            try {
                if(column["dataField"] == "PCR_ATTACH_FILE") {
                    this.$refs.refFilePCR.$refs.input.click();
                }
            }catch{}
        },

        async changeFilePCR(file) {
            if (file == "" || file == "undefined") {
                return;
            }
            this.file = file;
            const formData = new FormData();
            formData.append("file", this.photoPCRVal.file);
            formData.append("proc", this.photoPCRVal.proc);
            formData.append("folder", this.photoPCRVal.folder);
            formData.append("para", JSON.stringify([
                this.photoPCRVal.tes_file_pk,
                this.photoPCRVal.table_name,
                this.photoPCRVal.master_table,
                this.photoPCRVal.master_table_pk,
            ]));

            const res = await this.$axios({
                method: "post",
                url: "/dso/uploadfile",
                data: formData,
            });

            if (res.data.data) {
                let photo_pk = res.data.data.p_rtn_cur[0].PK;
                const dso = {
                    type: 'process',
                    updpro: 'sys_sel_file',
                    para: ["TVS_FILE_ATTACHMENT", photo_pk]
                };

                const result = await this._dsoCall(dso, 'process', false)
                if(result && result.length>0) {
                    let data = result[0];
                    
                    this.$refs.idGrid.onSet("PCR_ATTACH_FILE", data["FILENAME"] );
                    this.$refs.idGrid.onSet("TVS_FILE_ATTACHMENT_PK", data["PK"] );
                }
            }
        },
        
        

        async onViewPCR(e, data) {
            if(!!!data) {
                this.showNotification("warning", this.$t("warning"), this.$t('please_select_row'));
                return;
            } 

            if(!!!data.TVS_FILE_ATTACHMENT_PK) {
                this.showNotification("warning", this.$t("warning"), this.$t('no_file_uploaded'));
                return;
            }

            const dso = {
                type: 'process',
                updpro: 'sys_sel_file',
                para: ["TVS_FILE_ATTACHMENT", data["TVS_FILE_ATTACHMENT_PK"]]
            };

            const result = await this._dsoCall(dso, 'process', false)
            if(result && result.length>0) {
                let data = result[0];
                if(data.CONTENTTYPE == "image") {
                    let url = this._getImageUrlFromBuffer(data.DATA);
                    this.img_dialog_url = url;//"https://i.imgur.com/ZKXdJQL.jpeg";
                    this.img_dialog = true;
                } else {
                    try{
                        let _blob = new Blob([data.DATA], {
                            type: "application/octet-stream",
                        });
                        let _url = window.URL.createObjectURL(_blob);
                        var tag_a = document.createElement("a");
                        document.body.appendChild(tag_a);
                        tag_a.style = "display: none";
                        tag_a.href = _url;
                        tag_a.download = data.FILENAME ;
                        tag_a.click();
                        window.URL.revokeObjectURL(_url);
                        tag_a.remove();
                    } catch{

                    }
                }
                
            }
        },


        async onSearch(){
            let pa = [this.selectedOrg, this.selectedCompany, this.selectedStatus, this.selectedVisitorID, this.selectedVaccineStatus, this.selectedPCRStatus, this.selectedBeginFromDate, this.selectedBeginToDate, this.selectedEndFromDate, this.selectedEndToDate];
            this.pcr_bk = [];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1110030_grid_manage',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onSave(){
            this.pcr_bk = [];
            let pa = [this.selectedOrg, this.selectedCompany, this.selectedStatus, this.selectedVisitorID, this.selectedVaccineStatus, this.selectedPCRStatus, this.selectedBeginFromDate, this.selectedBeginToDate, this.selectedEndFromDate, this.selectedEndToDate];


            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1110030_grid_manage',
                updpro: 'hr_upd_1110030_grid_manage',
                elname:[
                    "_rowstatus", "PK", "TVS_COMPANY_PK", "TCO_ORG_PK", "VISITOR_ID", "VISITOR_NAME", "POSITION", "STATUS", "IN_ACTIVE_DT"
                    , "VACCINE_STATUS", "VACCINE_TYPE", "PCR_NEW", "PCR_PK", "PCR_STATUS", "PCR_DT", "PCR_EXPIRE_DT", "TVS_FILE_ATTACHMENT_PK"
                    , "PERSONAL_ID", "NATION", "SEX", "PERMANENT_ADDR", "CURRENT_ADDR", "BEGIN_DT", "END_DT", "TEL", "EMAIL", "REMARK"
                ],
                requirecol:[ "VISITOR_ID", "VISITOR_NAME"],
                para: pa
            }

            await this.$refs.idGrid.onSave(dso);

        },

        async onPrint(){

        },


        async onSearch2(){
            let pa = [this.selectedOrg2, this.selectedCompany2, this.selectedStatus2, this.selectedVisitorID2, this.selectedVaccineStatus2, this.selectedPCRStatus2, this.selectedBeginFromDate2, this.selectedBeginToDate2, this.selectedEndFromDate2, this.selectedEndToDate2, null];
            this.pcr_bk = [];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1110030_grid_pcr_his',
                para: pa
            }

            this.$refs.idGridPCR.onSearch(dso);
        },

        async onPrint2(){

        },

    } 


  }
</script>
