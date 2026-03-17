<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >

                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-3">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                        prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                                <v-col cols="12" md="12"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('existed_flag')" :lstData="flagList" v-model="selectedFlag" > </BaseSelect>
                                </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="10"  class="px-1 py-0">
                            <v-row>
                                <v-spacer></v-spacer>
                                <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                                <tr>
                                                    <td>
                                                        <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" />
                                                    </td>
                                                    <td>
                                                        <BaseButton btn_type="icon" large icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATA',onDelete1)"  />
                                                    </td>
                                                    <td>
                                                        <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave1)" />
                                                    </td>

                                                </tr>
                                </table>
                            </v-row>
                            </v-col>
                        </v-row>  
                    </v-col>
                </v-row>

            <!------------>
              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>
             <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>


    </v-container>  
</template> 



<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->


<script>

  import moment from "moment";
  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import "sweetalert2/src/sweetalert2.scss";


  export default {
    layout: 'default',
    middleware: 'user',

/////////////////////    COMPONENT   ////////////////////////////
/////////////////////    COMPONENT   ////////////////////////////

    components: {
        'hr-import' :HRImport , 
        'employee-dialog' :EmployeeDialog ,
        'action-confirm' : ActionConfirm,
        OrganizationDialog
        },

//////////////////////          DATA    ///////////////////////////
//////////////////////          DATA    ///////////////////////////

    data: () => ({

      selectedOrg1: "",
      orgList1: [],

      selectedCompany:"",
      companyList: [],
      
      flagList:[],
      selectedFlag:"Y",


      dsoJobDescription:{
        type: 'grid',
        selpro: 'HR_SEL_1011120_JOB_DESC',
        updpro: 'HR_UPD_1011120_JOB_DESC',
        elname:[
          "_rowstatus", "JOB_DESC_PK","ORG_PK",'ORG_NM','JOB_CODE','POS_NAME','EXIST_FLAG','JOB_DESC','NOXIOUS_FLAG','NOXIOUS_REMARK'
        ],
      },

    }),
    
///////////////////////////////     CREATE   //////////////////////////////
///////////////////////////////     CREATE   //////////////////////////////

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          
        //   await this.getOrgList() ;
        this.prepareCommonData();
        // this.prepareCommonData2();
       
    },

////////////////////////////           COMPUTE       /////////////////////////////////
////////////////////////////           COMPUTE       /////////////////////////////////

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return this.windowHeight - 400 },
  
    },

////////////////////           MOUNTED      //////////////////////
////////////////////           MOUNTED      //////////////////////

    mounted() {
        // this.createHeader();
    },

///////////////////    WATCH  ///////////////////////
///////////////////    WATCH  ///////////////////////

    watch: {
    
    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.flagList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.createHeader1();
      },

      async getOrgList() 
      {
        this.orgList1 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg1 = this.orgList1.length > 0 ?  this.orgList1[0].PK : this.selectedOrg1;

        this.orgList2 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg2 = this.orgList2.length > 0 ?  this.orgList2[0].PK : this.selectedOrg2;
      },

      openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },

      callbackOrg1(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
          }
        },

      createHeader1(){
          this.header1 =
              [
                  { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 200 },
                  { title: ("pos_name"), field: "POS_NAME", editable: false, type: "", width: 200 },
                  { title: ("pos_section"), field: "POS_SESCTION", editable: false, type: "", width: 200 },
                  { title: ("existed_flag"), field: "EXIST_FLAG", editable: false, type: "", width: 200 },
                  { title: ("job_description"), field: "JOB_DESC", editable: false, type: "", width: 200 },
                  { title: ("noxious_flag"), field: "NOXIOUS_FLAG", editable: false, type: "", width: 200 },
                  { title: ("noxious_remark"), field: "NOXIOUS_REMARK", editable: false, type: "", width: 350 },
              ];

      },

     
/////////////////////       /////////////////////////
/////////////////////       /////////////////////////
/////////////////////       /////////////////////////
     
   

       onSearch1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1, this.selectedFlag ];
    
        this.dsoJobDescription.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoJobDescription);
        this.$refs.idGrid1.resizeColumns();

       },


      onSave1() {
         let paramSearch1 = [this.selectedCompany, this.selectedOrg1, this.selectedFlag ];
    
        this.dsoJobDescription.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoJobDescription);
        this.$refs.idGrid1.resizeColumns();
        
      }, 

      onDelete1() {
         let paramSearch1 = [this.selectedCompany, this.selectedOrg1, this.selectedFlag ];
    
        this.dsoJobDescription.para = paramSearch1;
        this.$refs.idGrid1.onDelete(this.dsoJobDescription);
        this.$refs.idGrid1.resizeColumns();
        
      }, 
  
        
    }
  }
</script>






