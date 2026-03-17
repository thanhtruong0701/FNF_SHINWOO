<template>
<div>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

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
                    <BaseButton btn_type="text" icon_type="register" :btn_text="$t('register')"  @onclick="onRegister" v-bind:disabled.sync="isProcessing"  />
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
                        <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('visit_from')"  default class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('visit_to')" default class="px-0"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <v-row no-gutters align="center" justify="center">
                    <v-col cols="12" lg="5">
                        <DxDateBox  type="datetime" label="set_check_time" labelMode="floating" :placeholder="$t('set_check_time')" v-model="selectedCheckTime"/>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1">
                        <BaseSelect :label="$t('set_type')" :outlined="true" v-model="selectedSetType" :lstData="setTypeList"  item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="12" lg="4">
                        <v-row no-gutters>
                            <BaseButton btn_type="text" icon_type="log" :btn_text="$t('log')"  @onclick="getFromLog" v-bind:disabled.sync="isProcessing"  />
                            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"      @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                            <v-spacer></v-spacer>
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
            
        </v-row>
        

        <v-row no-gutters>
            <hr-grid ref='idGrid'
                :editable="true" 
                :height="limitHeight"
                :header="header"  
                :multiselect="true"
                @onCellDblClick="cellDbClick"
                :menu_context="true"
                :menu_context_custom="menuRightCustom"
                @onRightClick="onRightClick"
            />

            
        </v-row>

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

    <OrganizationDialog ref="orgDialog" :height="popUpHeight" @callback="callbackOrg"></OrganizationDialog>
    <VisitorRegister ref="visitorRegister" :pk="0"></VisitorRegister>
    <VisitorRegister ref="visitorEdit" :pk="selectedPK"></VisitorRegister>

    <TerminalGuestLog ref="guestLog" @callBack="onSelectedTerPic" :guest_id="selectedVisitorTerminal"></TerminalGuestLog>
  </v-container>  
  </div>
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import VisitorRegister from '@/components/part/11/VisitorRegister.vue';
import TerminalGuestLog from '@/components/part/11/TerminalGuestLog.vue';
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      OrganizationDialog,
      VisitorRegister,
      TerminalGuestLog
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
        menuRightCustom:[],
        setTypeList:[],

        actionProcess:null,
        selectedOrg:null,
        selectedCompany:null,
        selectedStatus:'ALL',
        selectedVisitorID:null,
        selectedFromDate:null,
        selectedToDate:null,
        selectedVaccineStatus:'ALL',
        selectedPCRStatus:'ALL',
        selectedPK:null,
        selectedCheckTime:null,
        selectedSetType:"IN",
        selectedVisitorTerminal:null,

        dialogLogTarget:"GRID",
        gridColumnTarget:null,

        img_dialog: false,
        img_dialog_url: "",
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

    mounted() {
      this.$watch(  
        () => 
            { return this.$refs.visitorEdit.dialogIsShow || this.$refs.visitorRegister.dialogIsShow },
            (val) => {
              if(!val) { this.onSearch();}
            }
      );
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

            this.setTypeList = [
                { CODE: 'IN' , NAME: this.$t("in") },
                { CODE: 'OUT' , NAME: this.$t("out") },
            ]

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


            this.menuRightCustom = [
                { id: 1, text: this.$t("view_detail"), icon: "mdi-text-box-search-outline"},
                { id: 2, text: this.$t("view_attachment"), icon: "mdi-text-box-search-outline"},
                { id: 3, text: this.$t("checkin"), icon: "mdi-clock"},
                { id: 4, text: this.$t("checkin_from_log"), icon: "mdi-clipboard-text-clock"},
                { id: 5, text: this.$t("checkout"), icon: "mdi-clock"},
                { id: 6, text: this.$t("checkout_from_log"), icon: "mdi-clipboard-text-clock"},
            ]
        },

        async createHeader(){
            await this.prepareCommonData();

            this.header = [
                { title: this.$t("no"), field:"NO", editable: false  , type: "", fixed: true, width:50, alignment:"center"},
                { title: this.$t("visit_no"), field:"VISIT_NO", editable: false  , type: "", fixed: true},
                { title: this.$t("req_time"), field:"REQ_TIME", editable: false  , type: "", fixed: true, width: 150},
                { title: this.$t("visitor_id"), field:"VISITOR_ID", editable: false  , type: "", fixed: true},
                { title: this.$t("visitor_name"), field:"VISITOR_NAME", editable: false  , type: "", width: 150},
                { title: this.$t("personal_id"), field:"PERSONAL_ID", editable: false  , type: ""},
                { title: this.$t("tel"), field:"TEL", editable: false  , type: ""},
                { title: this.$t("email"), field:"EMAIL", editable: false  , type: "", width: 200},

                { title: this.$t("vaccine_status" ) , field:"VACCINE_STATUS"    , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.vaccineStatusGrid}, group1: this.$t("vaccine_management")},
                { title: this.$t("vaccine_type" )   , field:"VACCINE_TYPE"      , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.vaccineTypeGrid}, group1: this.$t("vaccine_management") },
                { title: this.$t("pcr_status" )     , field:"PCR_STATUS"        , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.pcrStatusGrid}, group1: this.$t("vaccine_management")},
                { title: this.$t("pcr_expire_dt" )  , field:"PCR_EXPIRE_DT"     , editable: false  , type: "date", group1: this.$t("vaccine_management")},
                { title: this.$t("pcr_attach_file")  , field:"PCR_ATTACH_FILE"       , editable: false  , type: "", width: 200, group1: this.$t("vaccine_management")},

                { title: this.$t("contact_to"), field:"CONTACT_TO", editable: false  , type: "", group1: this.$t("contact_information"), width: 200},
                { title: this.$t("contact_dept"), field:"CONTACT_DEPT", editable: false  , type: "", group1: this.$t("contact_information"), width: 150},
                { title: this.$t("contact_position"), field:"CONTACT_POSITION", editable: false  , type: "", group1: this.$t("contact_information")},
                { title: this.$t("contact_reason"), field:"CONTACT_REASON", editable: false  , type: "", group1: this.$t("contact_information"), width: 200},
                { title: this.$t("total_visitor"), field:"TOTAL_VISITOR", editable: false  , type: "", group1: this.$t("contact_information")},
                { title: this.$t("checkin_time"), field:"CHECKIN_TIME", editable: false  , type: "", group1: this.$t("contact_information"), width: 150},
                { title: this.$t("checkin_by"), field:"CHECKIN_BY", editable: false  , type: "", group1: this.$t("contact_information")},
                { title: this.$t("checkout_time"), field:"CHECKOUT_TIME", editable: false  , type: "", group1: this.$t("contact_information"), width: 150},
                { title: this.$t("checkout_by"), field:"CHECKOUT_BY", editable: false  , type: "", group1: this.$t("contact_information")},
                { title: this.$t("check_note"), field:"CHECK_NOTE", editable: false  , type: "", group1: this.$t("contact_information")},

                { title: this.$t("remark"), field:"REMARK", editable: false  , type: "", width: 200},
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

        openOrgList(){
            this.$refs.orgDialog.dialogIsShow = true;
        },

        callbackOrg(data) {
            if(data) {
                this.selectedOrg = data.PK;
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

        onRegister(){
            this.$refs.visitorRegister.dialogIsShow = true;
        },

        async onSave(){
            let pa = [this.selectedOrg, this.selectedCompany, this.selectedStatus, this.selectedVisitorID, this.selectedVaccineStatus, this.selectedPCRStatus, this.selectedFromDate, this.selectedToDate];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1110035_manage_nocache',
                updpro: 'hr_upd_1110035_manage_nocache',
                para: pa,
                elname:["_rowstatus", "PK", "CHECKIN_TIME_SAVE" , "CHECKOUT_TIME_SAVE", "CHECK_NOTE"]
            }

            //console.log(this.$refs.idGrid.getData());

            await this.$refs.idGrid.onSave(dso);
        },

        async onSearch() {
            let pa = [this.selectedOrg, this.selectedCompany, this.selectedStatus, this.selectedVisitorID, this.selectedVaccineStatus, this.selectedPCRStatus, this.selectedFromDate, this.selectedToDate];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1110035_manage_nocache',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onPrint(){

        },

        cellDbClick(column, datas ){
            this.selectedPK = datas.PK;

            this.$refs.visitorEdit.dialogIsShow = true;
        },

        onRightClick(e, data){
            let menuClick = e.itemData;



            if(menuClick.id == 2) {
                this. onViewPCR(e, data) ;
                return;
            }

            if(!!!data) {
                this.showNotification("warning", this.$t("warning"), this.$t('please_select_row'));
                return;
            } 

            if(menuClick.id == 1) {
                let selectedDatas = this.$refs.idGrid.onSelectedData();
                let data = selectedDatas[0];
                this.selectedPK = data.PK;
                this.$refs.visitorEdit.dialogIsShow = true;

                return;
            }

            if(menuClick.id == 3 || menuClick.id == 5) { // checkin/check out now
                let now = Date.now();
                let formatSave = moment(now).format("YYYYMMDDHH:mm");
                let formatShow = moment(now).format(`${this.curLang.DATE_FORMAT.toUpperCase()} HH:mm`);
                if( menuClick.id == 3) {
                    this.$refs.idGrid.onSet("CHECKIN_TIME",formatShow );
                    this.$refs.idGrid.onSet("CHECKIN_TIME_SAVE",formatSave );
                }
                if( menuClick.id == 5) {
                    this.$refs.idGrid.onSet("CHECKOUT_TIME",formatShow );
                    this.$refs.idGrid.onSet("CHECKOUT_TIME_SAVE",formatSave );
                }
            }

            if(menuClick.id == 4 || menuClick.id == 6) {// checkin/check out now from log
                
                let selectedDatas = this.$refs.idGrid.onSelectedData();
                this.dialogLogTarget = "GRID";
                this.gridColumnTarget = menuClick.id == 4 ? "CHECKIN_TIME" : "CHECKOUT_TIME";
                if(selectedDatas && selectedDatas.length > 0) {
                    if(selectedDatas.length == 1) {
                        let data = selectedDatas[0];
                        this.selectedVisitorTerminal = data.VISITOR_ID;
                    } else {
                        this.selectedVisitorTerminal = null;
                    }
                }

                this.$refs.guestLog.dialogIsShow = true;
            }
        },

        onSet(){
            if(!!!this.selectedCheckTime) {
                this.showNotification("warning", this.$t("warning"), this.$t('please_select_check_time'));
                return;
            }

            let selectedDatas = this.$refs.idGrid.onSelectedData();
            if(!!!selectedDatas || selectedDatas.length <=0) {
                this.showNotification("warning", this.$t("warning"), this.$t('please_select_row'));
                return;
            }

            let setValue = this.selectedCheckTime;
            let formatSave = moment(setValue).format("YYYYMMDDHH:mm");
            let formatShow = moment(setValue).format(`${this.curLang.DATE_FORMAT.toUpperCase()} HH:mm`);

            if(this.selectedSetType == "IN") {
                this.$refs.idGrid.onSet("CHECKIN_TIME",formatShow );
                this.$refs.idGrid.onSet("CHECKIN_TIME_SAVE",formatSave );
            }

            if(this.selectedSetType == "OUT") {
                this.$refs.idGrid.onSet("CHECKOUT_TIME",formatShow );
                this.$refs.idGrid.onSet("CHECKOUT_TIME_SAVE",formatSave );
            }
        },

        getFromLog(){
            this.dialogLogTarget = "SET";
            this.selectedVisitorTerminal = null;
            this.$refs.guestLog.dialogIsShow = true;
        },

        onSelectedTerPic(data){
            if(data) {
                let checkTime = moment(data.WORK_TIME, 'YYYYMMDDHHmmss').toDate();
                let formatSave = moment(checkTime).format("YYYYMMDDHH:mm");
                let formatShow = moment(checkTime).format(`${this.curLang.DATE_FORMAT.toUpperCase()} HH:mm`);
                if(this.dialogLogTarget == "GRID") {
                    if(this.gridColumnTarget  == "CHECKIN_TIME") {
                        this.$refs.idGrid.onSet("CHECKIN_TIME",formatShow );
                        this.$refs.idGrid.onSet("CHECKIN_TIME_SAVE",formatSave );
                    }
                    if(this.gridColumnTarget  == "CHECKOUT_TIME") {
                        this.$refs.idGrid.onSet("CHECKOUT_TIME",formatShow );
                        this.$refs.idGrid.onSet("CHECKOUT_TIME_SAVE",formatSave );
                    }
                }

                if(this.dialogLogTarget == "SET") {
                    this.selectedCheckTime = checkTime;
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


        

    } 


  }
</script>
<style scoped>
    .dx-datebox :deep() div.dx-dropdowneditor-input-wrapper > div.dx-texteditor-container > div.dx-texteditor-input-container > input.dx-texteditor-input{
        height: auto !important;
    }
    .dx-datebox 
    {
        border: 1px solid #9e9e9e !important
    }
</style>
