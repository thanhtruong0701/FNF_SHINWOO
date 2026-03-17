<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        

        <!-- =================================================Master Recruitment================================================================== -->
        <!-- =================================================================================================================================-->


              <v-row no-gutters class='my-0 py-1' >
                      <v-col cols='12' lg="12" class='my-0 pb-0'>
                        <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover"   >
                          <span>{{ $t('MASTER RECRUITMENT') }}</span>
                        </v-card-title>
                      </v-col>
              </v-row>

              <v-form lazy-validation ref="entryForm" v-model="formIsValid">
            
                      <v-row class="px-6 py-1" >
                              <v-col cols="12" lg="6"  class="px-0 py-0">  
                                  <v-row no-gutters>
                                      <v-col cols="12" lg="6"  class="px-1 py-0">                                          
                                          <BaseInput :outlined="true"  :clearable="false"  :label="$t('applicant_no')" v-model="data.APP_NO"  @keyPressEnter="getRecReqPK"  ></BaseInput>

                                      </v-col>
                                      <v-col cols="12" lg="6"  class="px-1 py-0">                                         
                                          <BaseInput :outlined="true"  :clearable="false"  :label="$t('applicant_status')" v-model="data.APP_STATUS_NM"  readonly></BaseInput>
                                      </v-col>
                                  </v-row>      
                              </v-col>   


                          
                              <v-col cols="12" lg="3"  class="px-1 py-0" >  
                                  <v-row  >                        

                                      <v-col cols="12" lg="2"  class="px-0 py-0">                            
                                      </v-col>

                                      <v-col cols="12" lg="2"  class="px-0 py-0">
                                          <BaseButton btn_type="icon" large icon_type="popup" :btn_text="$t('')"       @onclick="selectFindApplicant" v-bind:disabled.sync="isSearchMaster" />
                                      </v-col>

                                      <v-col cols="12" lg="2"  class="px-0 py-0">
                                          <BaseButton btn_type="icon" large icon_type="add" :btn_text="$t('')"       @onclick="actionProcess='ADD'; onProcessConfirm('ADD', onReset)" v-bind:disabled.sync="isAddMaster" />
                                      </v-col>

                                      <v-col cols="12" lg="2"  class="px-0 py-0">
                                          <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('')"       @onclick="actionProcess='SAVE'; onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isSaveMaster" />
                                      </v-col>

                                      <v-col cols="12" lg="2"  class="px-0 py-0">
                                          <BaseButton btn_type="icon" large icon_type="delete"   :btn_text="$t('')"       @onclick="actionProcess='DELETE'; onProcessConfirm('DELETE', onDelete)" v-bind:disabled.sync="isDeleteMaster" />
                                      </v-col>

                                      <v-col cols="12" lg="2"  class="px-0 py-0">
                                          <BaseButton btn_type="icon" large icon_type="excel" :btn_text="$t('')"     @onclick="onReport" v-bind:disabled.sync="isExport" />
                                      </v-col>
                                  </v-row>      
                              </v-col>  

                              
                              <v-col cols="12" lg="3"  class="px-1 py-0">  
                                  <v-row no-gutters >
                                      <v-spacer></v-spacer>
                                          <BaseButton btn_type="default"  icon_type=""  :btn_text="$t('approval_request')"       @onclick="actionProcess='APPROVAL'; onProcessConfirm('APPROVAL', onApproval)" v-bind:disabled.sync="isApprove" />
                                          <BaseButton btn_type="default"  icon_type=""  :btn_text="$t('cancel_request')"   @onclick="actionProcess='CANCEL'; onProcessConfirm('CANCEL', onCancel)" v-bind:disabled.sync="isCancel" />
                                  </v-row>  
                              </v-col>  

                      </v-row>
      
                      <v-row class="px-6 py-1" >
                              <v-col cols="12" lg="6"  class="px-1 py-0">  
                                  <BaseInput :outlined="true"  :clearable="false"  :label="$t('applicant')" v-model="data.APP_ID_NAME" @click='selectEmpRec'  :rules="validationRule.nameRules"></BaseInput>
                              </v-col>   

                              <v-col cols="12" lg="6"  class="px-1 py-0">  
                                  <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="data.TCO_ORG_PK" :rules="validationRule.nameRules"
                                          prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                              @click:prepend-inner="openOrgList"> </BaseSelect>  
                              </v-col>   
                      </v-row>
      
                      <v-row class="px-6 py-1" >
                              <v-col cols="12" lg="6"  class="px-1 py-0">  
                                  <BaseInput :outlined="true"  :clearable="false"  :label="$t('approver')" v-model="data.MK_ID_NAME"  @click='selectApproverRec'  :rules="validationRule.nameRules"></BaseInput>                                 
                              </v-col>   
                              <v-col cols="12" lg="6"  class="px-1 py-0">                                    
                                  <BaseInput :outlined="true"  :clearable="false"  :label="$t('approver_note')" v-model="data.APPROVER_NOTE"  ></BaseInput>
                              </v-col> 
                      </v-row>

                      <v-row class="px-6 py-1" > 
                              <v-col cols="12" lg="6"  class="px-0 py-0">  
                              <v-row no-gutters>
                                      <v-col cols="12" lg="6"  class="px-1 py-0">                                           
                                          <BaseInput :outlined="true"  :clearable="false"  :label="$t('period(times)')" v-model="data.PERIOD" :rules="validationRule.nameRules" ></BaseInput>
                                      </v-col>  
                                      <v-col cols="12" lg="3"  class="px-1 py-0">
                                          <BaseDatePicker default v-model="data.FROM_DT" outlined  :label="$t('from')"  :rules="validationRule.nameRules"></BaseDatePicker>                                         
                                      </v-col>
                                      <v-col cols="12" lg="3"  class="px-1 py-0">
                                          <BaseDatePicker default v-model="data.TO_DT" outlined  :label="$t('to')" :rules="validationRule.nameRules" ></BaseDatePicker>                                         
                                      </v-col>
                                  </v-row>   
                              </v-col> 

                              <v-col cols="12" lg="6"  class="px-1 py-0">  
                              <v-row no-gutters>
                                      <v-col cols="12" lg="4"  class="px-1 py-0">  
                                          <BaseInput :outlined="true"  :clearable="false"  :label="$t('total_employee(s)')" v-model="selectedTotalEmp" readonly ></BaseInput>
                                      </v-col>  
                                      <v-col cols="12" lg="8"  class="px-1 py-0">
                                          <BaseInput :outlined="true"  :clearable="false"  :label="$t('description')" v-model="data.NOTE"  ></BaseInput>                                         
                                      </v-col>
                                  </v-row>   
                              </v-col> 
                      </v-row>
              </v-form>
              <!-- =================================================Detail Recruitment================================================================== -->
              <!-- =================================================================================================================================-->
      

              <v-row no-gutters class='my-0 py-1' >
                      <v-col cols='12' class='my-0 pb-0'>
                        <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover"   >
                          <span>{{ $t('DETAIL RECRUITMENT') }}</span>
                        </v-card-title>
                      </v-col>
              </v-row>

              <v-row>
                      <v-spacer></v-spacer>
                      <v-col cols="12" lg="3"  class="px-1 py-0" >  
                          <v-row  >
                              <v-col cols="12" lg=""  class="px-0 py-0">                            
                              </v-col>

                              <v-col cols="12" lg="2"  class="px-0 py-0">
                                  <BaseButton btn_type="icon" medium icon_type="add" :btn_text="$t('')"       @onclick="onAddDetail" v-bind:disabled.sync="isAddDetail" />
                              </v-col>

                              <v-col cols="12" lg="2"  class="px-0 py-0">
                                  <BaseButton btn_type="icon" medium icon_type="save" :btn_text="$t('')"       @onclick="onSaveDetail" v-bind:disabled.sync="isSaveDetail" />
                              </v-col>

                              <v-col cols="12" lg="2"  class="px-0 py-0">
                                  <BaseButton btn_type="icon" medium icon_type="delete"   :btn_text="$t('')"    @onclick="onDeleteDetail"  v-bind:disabled.sync="isDeleteDetail" />
                              </v-col>

                              <v-col cols="12" lg="2"  class="px-1 py-0">   
                              </v-col>  
                          </v-row>    
                      </v-col>  
                      <BaseGridView ref='idGrid' :headertype="1" :editable="true" :height="limitHeight" :header="header1" ></BaseGridView>    
                </v-row>
  

              <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>
              <emp-rec-dialog ref="EmpRecDialog" @closeEmpRecDialog="EmpRecDialog = false" @callBack="onReturnEmpRec" :multiSelectMode="false"></emp-rec-dialog>
              <approver-rec-dialog ref="ApproverRecDialog" @closeEmpRecDialog="ApproverRecDialog = false" @callBack="onReturnApproverRec" :multiSelectMode="false"></approver-rec-dialog>
              <find-applicant-dialog ref="FindApplicantDialog" @closeEmpRecDialog="FindApplicantDialog = false" @callBack="onReturnFindApplicant" :multiSelectMode="false"></find-applicant-dialog>
              
   
    </v-container>  
</template> 






<script>

  import moment from "moment";
  import 'sweetalert2/src/sweetalert2.scss'
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';

  import EmpRecDialog from '@/components/part/15/10/1510020_hr_emp_rec_dialog.vue';
  import ApproverRecDialog from '@/components/part/15/10/1510020_hr_approver_rec_dialog.vue';
  import FindApplicantDialog from '@/components/part/15/10/1510020_hr_find_applicant_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
         'employee-dialog': EmployeeDialog,
         'emp-rec-dialog': EmpRecDialog,
         'approver-rec-dialog': ApproverRecDialog,
         'find-applicant-dialog':FindApplicantDialog,
          CommCodeModify,
          OrganizationDialog
     },

    data: () => ({
        
        search_yn:false,

        isInProcessing: false,
        formIsValid: undefined, 

        isAddMaster:true,
        isSaveMaster:false,
        isSearchMaster:false,
        isDeleteMaster:true,
        isExport:true,
        isApprove:true,
        isCancel:true,
        isAddDetail: true,
        isSaveDetail:true,
        isDeleteDetail:true,

        dataOrgCompany:null,
        companyList: [],
        selectedCompany:0,

        actionDialog:false,
        actionProcess:'',

        selectedApp_no:'',
        selectedApp_status:'',
        selectedApp:'',

        orgList:[],
        selectedOrg:'',

        selectedApprover:'',
        selectedApproverPK:null,
        selectedApprover_note:'',

        selectedPeriod:'',
        selectedFrom:'',
        selectedTo:'',
        selectedDescrip:'',

        selectedApp:'',
        selectedAppPK:'',

        pk:0,
        data:null,
        params: null,

        data_extra:null,
        params_extra: null,

        posList:[],
        eduList:[],
        lang_typeList:[],
        lang_resultList:[],
        provinceList :[],
        shiftList :[],

        selectedTotalEmp:0,

        
        header1:[],


    }),

    async created() {
       await this.initOject();
        this.prepareCommonData();
        
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },


      limitHeight() 
          { 
            return this.windowHeight - 400 ;
          }
    },



    mounted() {

    },

    watch:{

     
    },


    methods: {

    openSearch(){
        this.search_yn = !this.search_yn;
      },

    async initOject(){

         this.params = [ 
          "_rowstatus", "PK", "APP_PK", "APP_ID","APP_FULL_NAME","ORG_NM", "TCO_ORG_PK",
            "APPROVER_PK","MK_ID","MK_FULL_NAME","NOTE","PERIOD", "FROM_DT","TO_DT","APP_STATUS_NM",
            "APP_NO","MAKER_PK","APP_STATUS","APPROVER_NOTE","APP_ID_NAME","MK_ID_NAME"
        ] ;		

        this.data = this._initObject(this.params);
       
      },    



    async prepareCommonData(){
           
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0008" ,"HR0160","HR0143","HR0144","HR0021","HR0161"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

            this.orgList = await this._getOrgByUser(this.user.PK);
            this.orgList.push({ PK:'', TEXT:this.$t("") });
            this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;

            this.posList = listCommonCode[0];
            this.eduList = listCommonCode[1];
            this.lang_typeList = listCommonCode[2];
            this.lang_resultList = listCommonCode[3];
            this.provinceList = listCommonCode[4];
            this.shiftList = listCommonCode[5];



            await this.createHeader();

        },


    async createHeader() {
          this.header1 = [
         
                    { title: ("employee(s)"), field: "REQ_NUM", editable: true, type: "",  fixed: true },
                    { title: ("emp_male"), field: "REQ_NUM_MALE", editable: true, type: "",  fixed: true,  },
                    { title: ("emp_female"), field: "REQ_NUM_FEMALE", editable: true, type: "" , fixed: true},
                    { title: ("position"), field: "POS_TYPE", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.posList } },
                    { title: ("education"), field: "EDU_TYPE", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.eduList }},
                     { title: ("experience(years)"), field: "EXPERIENCE_YEAR", editable: true, type: "" },
                    { title: ("height"), field: "HEIGHT", editable: true, type: "" },
                     { title: ("weight"), field: "WEIGHT", editable: true, type: "" },
                      { title: ("major"), field: "MAJOR", editable: true, type: "" },
                     { title: ("area"), field: "PROVINCE_TYPE", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.provinceList }},
                     { title: ("shift_working"), field: "SHIFT_TYPE", editable: true, type: "list"   ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.shiftList }},
                     { title: ("language"), field: "LANG_TYPE", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lang_typeList } },
                     { title: ("language_certificate"), field: "LANG_RESULT", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lang_resultList }},
                     { title: ("computer_skill"), field: "COMPUTER_SKILL", editable: true, type: "" },
                     { title: ("other"), field: "OTHER", editable: true, type: "" },
                     { title: ("remark"), field: "REMARK", editable: true, type: "" },
                    { title: ("approver_remark"), field: "APPROVER_NOTE", editable: true, type: "" },    
                   
        ];
        
      },


    openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

    callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },


    selectFindApplicant (){
            this.$refs.FindApplicantDialog.dialogIsShow = true;
    },



   async onReturnFindApplicant(data1) {
            if (!!!data1) return;

            if (!Array.isArray(data1)) {
                  this.data.PK = data1.THR_REC_REQUEST_PK;
                  await this.getRecReqInfo();
                  await this.enableButton();
                  await this.cal_total();                

            } 
            else {
                  data1 = data1[0];
                  this.data.PK = data1.THR_REC_REQUEST_PK;
                  await this.getRecReqInfo();
                  await this.enableButton();
                  await this.cal_total();

            }
        },       




    selectEmpRec() {
            this.$refs.EmpRecDialog.dialogIsShow = true;
        },
    
    

        
    onReturnEmpRec(data1) {
            if (!!!data1) return;

            if (!Array.isArray(data1)) {
                
                this.data.APP_ID_NAME = data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.APP_PK = data1.PK;
                this.data.APP_ID = data1.EMP_ID
                this.data.APP_FULL_NAME = data1.FULL_NAME;

                this.data.MAKER_PK = data1.PK;

                this.data.TCO_ORG_PK=data1.TCO_ORG_PK;
                this.data.MK_ID_NAME = data1.APPROVER_ID + " - " + data1.APPROVER_NAME;
                this.data.MK_ID = data1.APPROVER_ID;
                this.data.MK_FULL_NAME = data1.APPROVER_NAME;

            } else {
                data1 = data1[0];

                this.data.APP_ID_NAME = data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.APP_PK = data1.PK;
                this.data.APP_ID = data1.EMP_ID
                this.data.APP_FULL_NAME = data1.FULL_NAME;

                this.data.MAKER_PK = data1.PK;

                this.data.TCO_ORG_PK=data1.TCO_ORG_PK;
                this.data.MK_ID_NAME = data1.APPROVER_ID + " - " + data1.APPROVER_NAME;
                this.data.MK_ID = data1.APPROVER_ID;
                this.data.MK_FULL_NAME = data1.APPROVER_NAME;
            }
        },       


    selectApproverRec() {
           
            this.$refs.ApproverRecDialog.dialogIsShow = true;
            
        },


    onReturnApproverRec(data1) {
            if (!!!data1) return;

            if (!Array.isArray(data1)) {

                this.data.MK_ID_NAME = data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.MK_ID = data1.EMP_ID;
                this.data.MK_FULL_NAME = data1.FULL_NAME;
                this.data.APPROVER_PK = data1.PK;



            } else {
                data1 = data1[0];

                this.data.MK_ID_NAME = data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.MK_ID = data1.EMP_ID;
                this.data.MK_FULL_NAME = data1.FULL_NAME;
                this.data.APPROVER_PK = data1.PK;
            }
        },   

    async getRecReqPK(){
        const dso = {
          type: 'control',
          selpro: 'HR_1510020_FIND_REC_APP',
          para: [this.data.APP_NO]
        }

        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.data.PK = result.PK;
          if(this.data.PK>0)
          {
            
            await this.getRecReqInfo();
            await this.enableButton();
            await this.cal_total();
          } 
          else 
          {
            this.onReset();
            this.setDefaultData();
            await this.disableButton();
            this.showNotification("danger", this.$t("dont_have_app_no"), '');
          }
        } 
        else 
        {
          this.onReset();
          this.setDefaultData();
          await this.disableButton();
          this.showNotification("danger", this.$t("dont_have_app_no"), '');
        }

      },

    onReset(){
        this.initOject();
        this.setDefaultData();
        this.disableButton();
        this.selectedTotalEmp=0;
        this.$refs.idGrid.onClear();   
      },
    
    setDefaultData(){  
        this.data.FROM_DT= moment(new Date()).format('YYYYMMDD');
        this.data.TO_DT= moment(new Date()).format('YYYYMMDD');
    },


     async getRecReqInfo(){
        const dso = {
          type: 'control',
          selpro: 'HR_1510020_SEL_REC_APP',
          para: [this.data.PK]
        }

        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.data = result;
          await this.onSearchDetail();
           
        } 
      },

    async onSearchDetail(){
        let pa = [this.data.PK];
        const dso = {
          type: 'grid',
          selpro: 'HR_1510020_SEL_REC_DETAIL',
          para: pa
        };

        await this.$refs.idGrid.onSearch(dso,false);

      },

    async cal_total (){

        

        let dataList = await this.$refs.idGrid.getDataSource();
        let req_num=0;
        for (let i=0; i<dataList.length;i++)
            {
                req_num += parseInt(this.$refs.idGrid.getCellValue("REQ_NUM",i));                
            }
        this.selectedTotalEmp=req_num;
    }   ,  
    
    
    
    async onSave(){
  
        if(this.$refs.entryForm.validate()  ) 
        {

          this.formIsValid = true;

          if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
            this.data._rowstatus = 'u';
          }

          let _status = this.data._rowstatus+"";
          
        const dso = {
            type: 'control',
            selpro: 'HR_1510020_SEL_REC_APP',
            updpro: 'HR_1510020_UPD_REC_APP',
            para: [this.data.PK],
            elname:[ 
                    "_rowstatus", "PK", "APP_PK", "ORG_NM", "TCO_ORG_PK","APPROVER_PK","NOTE",
                    "PERIOD","FROM_DT","TO_DT",  "APP_NO", "MAKER_PK", "APP_STATUS", "APPROVER_NOTE"
                    ] ,
            data: this.data,
          }
 
          const result = await this._dsoCall(dso, 'update', true)
          console.log("result",result);
             
          if(result) {
            this.data = result;
            this.enableButton();

            if(_status !== 'd') {
              this.onSaveDetail();
            }
            
            if(_status === 'd') {
              this.onReset(); 
            }

          }


          else {
            console.log("ddd");
            this.showNotification("danger", this.$t("error_occurs"), '');
          }

        }
        else
            {
            this.formIsValid = false;
            this.showNotification("danger", this.$t("please_input_data"), '');
            }
      },


      async onAddDetail(){
        let newData = { PK: new Date(), _rowstatus: 'i' };
        this.$refs.idGrid.onAdd(newData);
      },


      async onSaveDetail(){
        
        if ( this.$refs.idGrid.onCheckValid(["REQ_NUM"])  
                 && this.$refs.idGrid.onCheckValid(["REQ_NUM_MALE"])  
                  && this.$refs.idGrid.onCheckValid(["REQ_NUM_FEMALE"]))
        {
            let dataList = this.$refs.idGrid.getDataSource();
            console.log("dataList",dataList.length);
            for (let i=0; i<dataList.length;i++)
            {
                
                let req_num= parseInt(this.$refs.idGrid.getCellValue("REQ_NUM",i));
                let req_num_male = parseInt(this.$refs.idGrid.getCellValue("REQ_NUM_MALE",i));
                let req_num_female = parseInt(this.$refs.idGrid.getCellValue("REQ_NUM_FEMALE",i));
                
                 if(req_num!==(req_num_male + req_num_female) )
                 {
                    this.showNotification("danger", this.$t("number_employee_invalid"), '');
                    return;
                 }
            }

            this.$refs.idGrid.onSetAll("THR_REC_REQUEST_PK", this.data.PK, false);
            const dso = {
            type: 'grid',
            selpro: 'HR_1510020_SEL_REC_DETAIL',
            updpro: 'HR_1510020_UPD_REC_DETAIL',
            para: [this.data.PK],
            elname:[
                "_rowstatus", "REQ_NUM", "REQ_NUM_MALE","REQ_NUM_FEMALE","POS_TYPE","EDU_TYPE","EXPERIENCE","HEIGHT","WEIGHT",
                "MAJOR","PROVINCE_TYPE","SHIFT_TYPE","LANG_TYPE","LANG_RESULT","COMPUTER_SKILL","OTHER","REMARK",
                "THR_REC_REQUEST_PK","PK"            
            ],
            requirecol:[ "REQ_NUM","REQ_NUM_MALE","REQ_NUM_FEMALE"],
            };

             await this.$refs.idGrid.onSave(dso, false);
             await this.cal_total();
        }
        else{
        
          this.showNotification("danger", this.$t("please_input_data"), '');
        }

      },



    async onDelete(){
        this.data._rowstatus ='d';
        this.onSave();
    },


    async onDeleteDetail(){
         const dso = {
            type: 'grid',
            selpro: 'HR_1510020_SEL_REC_DETAIL',
            updpro: 'HR_1510020_UPD_REC_DETAIL',
            para: [this.data.PK],
            elname:[
                "_rowstatus", "REQ_NUM", "REQ_NUM_MALE","REQ_NUM_FEMALE","POS_TYPE","EDU_TYPE","EXPERIENCE","HEIGHT","WEIGHT",
                "MAJOR","PROVINCE_TYPE","SHIFT_TYPE","LANG_TYPE","LANG_RESULT","COMPUTER_SKILL","OTHER","REMARK",
                "THR_REC_REQUEST_PK","PK"            
            ],
            requirecol:[ "REQ_NUM","REQ_NUM_MALE","REQ_NUM_FEMALE"],
            };

            await this.$refs.idGrid.onDelete(dso,false);
            await this.cal_total();
      },
    
    

    async onApproval(){
        if (this.selectedTotalEmp==0){
            this.showNotification("danger", this.$t("please_input_data_detail"), '');
            return;
        }
        else{
            
            const dso = {
                    type: 'process',
                    updpro: 'HR_1510020_APPROVE_REC',
                    para: [this.data.PK],
                 }
        
            const result = await this._dsoCall(dso, 'update', false)
            if(result) {
                const rtn = result[0];      
                this.data.APP_STATUS_NM=rtn.APP_STATUS_NAME;
                this.data.APP_STATUS=rtn.APP_STATUS;
                this.enableButton();
            } 
          
        }
    },


    async onCancel(){
            
            const dso = {
                    type: 'process',
                    updpro: 'HR_1510020_CANCEL_REC',
                    para: [this.data.PK],
                 }
        
            const result = await this._dsoCall(dso, 'update', false)
            if(result) {
                const rtn = result[0];      
                this.data.APP_STATUS_NM=rtn.APP_STATUS_NAME;
                this.data.APP_STATUS=rtn.APP_STATUS;
                this.enableButton();
            } 
          
        },
    
    
    async disableButton(){
       
        this.isAddMaster=true;
        this.isSaveMaster=false;
        this.isSearchMaster=false;
        this.isDeleteMaster=true;
        this.isExport=true;
        this.isApprove=true;
        this.isCancel=true;
        this.isAddDetail= true;
        this.isSaveDetail=true;
        this.isDeleteDetail=true;
      },


      async enableButton(){
       

        if (this.data.APP_STATUS =='01')
        {
            this.isAddMaster=false;
            this.isSaveMaster = false;
            this.isDeleteMaster=false;
            this.isExport=false;
            this.isApprove=false;
            this.isCancel=true;
            this.isAddDetail= false;
            this.isSaveDetail=false;
            this.isDeleteDetail=false;
        }
        else if (this.data.APP_STATUS =='02')
        {
            
            this.isAddMaster=false;
            this.isSaveMaster = true;
            this.isDeleteMaster=true;
            this.isExport=true;
            this.isApprove=true;
            this.isCancel=false;
            this.isAddDetail= true;
            this.isSaveDetail=true;
            this.isDeleteDetail=true;
        }


        

      },


      onReport(){}

    
       

       
    }
  }
</script>
