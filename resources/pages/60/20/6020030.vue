<template>
  <v-container fluid class="px-0 pt-0" >
       <v-card>
         <v-row dense class="pr-2">
          <v-spacer />
          <div class="d-flex">
            <BaseButton icon_type="search"  :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
            <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="addNew" />
            <BaseButton icon_type="save"    :btn_text="$t('save')"   :disabled="false" @onclick="onSave" />
            <BaseButton icon_type="delete"  :btn_text="$t('delete')" :disabled="false" @onclick="onDeleteCf" />
            <BaseButton icon_type="print"   :btn_text="$t('print')"  :disabled="false" @onclick="onExportExcel" />
          </div>
        </v-row>
        <v-row dense class="pt-2">
            <v-col cols="3">
                  <v-select 
                    dense cache-items hide-details outlined 
                    item-value="PK" item-text="TEXT" :label="$t('company', 'common')" 
                    :items="companyList" 
                    v-model="selectedCompany"
                    class="white"
                    >
                  </v-select>
            </v-col>
            <!-- Partner -->
            <v-col cols="3">
              <v-text-field outlined dense hide-details readonly :label="$t('partner', 'common')" v-model="txtPartnerID_NM" @dblclick="openPartnerDialog">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="txtPartnerPK = '', txtPartnerID = '', txtPartnerName='', txtPartnerID_NM=''">mdi-eraser</v-icon>
                    </template>
                    <span>{{ $t('reset', 'common') }}</span>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
            <v-col cols="1">   
                <v-checkbox dense class="my-1" :label="$t('active')" true-value="Y" false-value="N" v-model="use_yn"></v-checkbox>
            </v-col>
            <v-col cols="3">
                <v-text-field
                  clearable dense cache-items hide-details outlined 
                  ref="txtAccountNo"
                  :label="$t('accountno')"
                  @keypress.enter="search"
                  v-model="txtAccountNo"
                ></v-text-field>
            </v-col>    
            <v-col cols="2">
                  <v-select 
                    dense cache-items hide-details outlined 
                    item-value="PK" item-text="TEXT" :label="$t('report', 'common')" 
                    :items="reportList" 
                    v-model="lstReport"
                    class="white"
                    >
                  </v-select>
            </v-col>
        </v-row>
        <v-row  align="center" >
          <v-col cols="12">
            <v-card v-resize="onResize">
                <DxDataGrid       ref="grid_RATE"  column-resizing-mode="widget" 
                                  :allow-column-resizing="true" 
                                  :data-source="dataList" 
                                  :height="limitHeight" 
                                  :show-borders="true" 
                                  :show-row-lines="true"
                                  :loadPanel="{ enabled: true, text: $t('is_loading', 'common') }"
                                  key-expr="PK"
                                  @row-updated="onCellChanged"
                                  @cellDblClick="openDialog"
                                  @selection-changed="onSelectionChanged"
                        >
                                  
                        <DxColumn data-field="PK" 
                                :allow-editing="false"
                                :caption="$t('pk')" 
                                  width="0"
                                >
                        </DxColumn>
                        <DxColumn data-field="NO" 
                                :allow-editing="false"
                                :caption="$t('no')" 
                                >
                        </DxColumn>
                        <DxColumn data-field="CUST_ID" 
                                :allow-editing="false"
                                :caption="$t('cust_id')" 
                                  width="80"
                                >
                        </DxColumn>
                        <DxColumn data-field="CUST_NM" 
                                :allow-editing="false"
                                :caption="$t('cust_nm')" 
                                  width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="BEDEFI_NM" 
                                :allow-editing="true"
                                :caption="$t('bedefi_nm')" 
                                  width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="BEDEFI_BANK_NM" 
                                :allow-editing="true"
                                :caption="$t('bedefi_bank_nm')" 
                                  width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="BRANCH" 
                                :allow-editing="true"
                                :caption="$t('branch')" 
                                  width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="ACCOUNT_NO" 
                                :allow-editing="true"
                                :caption="$t('account_no')" 
                                  width="120"
                                >
                        </DxColumn>
                        <DxColumn
                          data-field="CCY"
                          :caption="$t('ccy', 'common')"
                          width="60"
                        >
                        <DxLookup
                            display-expr="CODE"
                            value-expr="CODE"
                            :data-source="ccylist"
                          />
                        </DxColumn>
                        <DxColumn data-field="REMARK" 
                                :allow-editing="true"
                                :caption="$t('remark')" 
                                width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="CUST_PK" 
                                :allow-editing="false"
                                :caption="$t('cust_pk')" 
                                  width="0"
                                >
                        </DxColumn>
                        <DxColumn data-field="TCO_COMPANY_PK" 
                                :allow-editing="false"
                                :caption="$t('tco_company_pk')" 
                                  width="0"
                                >
                        </DxColumn>
                        <DxColumn data-field="CONFIRM_YN" 
                                  alignment="center" 
                                :allow-editing="true"
                                :caption="$t('confirm_yn')" 
                                  width="80"                           
                                  cell-template ="yn-template"
                                >
                        </DxColumn>
                        <DxColumn data-field="CRT_BY" 
                                :allow-editing="false"
                                :caption="$t('crt_by')" 
                                  width="80"
                                >
                        </DxColumn>
                        <DxColumn data-field="CRT_DT" 
                                  data-type="date"
                                :allow-editing="false"
                                :caption="$t('crt_dt')" 
                                  width="120"
                                >
                        </DxColumn>
                        <DxColumn data-field="FROM_DT" 
                                  data-type="date"
                                :allow-editing="true"
                                :caption="$t('from_dt')" 
                                  width="80"
                                >
                        </DxColumn>
                        <DxColumn data-field="TO_DT" 
                                  data-type="date"
                                :allow-editing="true"
                                :caption="$t('to_dt')" 
                                  width="80"
                                >
                        </DxColumn>
                        <DxColumn data-field="USE_YN"
                                  alignment="center" 
                                  data-type="boolean"
                                :allow-editing="true"
                                :caption="$t('use_yn')" 
                                  width="80"
                                  cell-template ="yn-template"
                                >
                        </DxColumn>
                        <DxColumn data-field="MOD_BY" 
                                :allow-editing="false"
                                :caption="$t('mod_by')" 
                                  width="80"
                                >
                        </DxColumn>
                      <DxColumn data-field="MOD_DT" 
                                :allow-editing="false"
                                :caption="$t('mod_dt')" 
                                  width="80"
                                >
                        </DxColumn>
                        <DxColumn data-field="ADDRESS" 
                                :allow-editing="true"
                                :caption="$t('address')" 
                                  width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="CITY" 
                                :allow-editing="true"
                                :caption="$t('city')" 
                                width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="BRANCH_CODE" 
                                :allow-editing="true"
                                :caption="$t('branch_code')" 
                                width="200"
                                >
                        </DxColumn>
                        <DxColumn data-field="BEDEFI_BANK_CODE" 
                                :allow-editing="true"
                                :caption="$t('bedefi_bank_code')" 
                                width="200"
                                >
                        </DxColumn>

                        <template #yn-template="{ data }">
                          <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)">
                        </template>

                        <DxEditing :allow-updating="true" start-edit-action="dblClick"  mode="cell" />
                        <DxScrolling mode="infinite" />
                        <DxKeyboardNavigation :edit-on-key-press="true" />
                        <DxSelection v-if="multiselect" mode="multiple"/>
                        <DxSelection v-if="!multiselect" mode="single"/>
                      </DxDataGrid>
            </v-card>
          </v-col>
          <delete-confirm v-if="deleteDialog" @onCloseDialog="deleteDialog = false" @onConfirm="onDelete"></delete-confirm>

        </v-row>
</v-card>
   <bank-branch-dialog ref="branchDialog" @returnBankBranchInfo="mappingBankgrd"></bank-branch-dialog> 
   <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"   ></partner-dialog>
   <partner-dialog ref="grdpartnerDialog" @callBackData="mappingPartnergrd"   ></partner-dialog>
   <partner-dialog ref="grdpartnerDialog2" @callBackData="mappingPartnergrd2"   ></partner-dialog>
</v-container>  
</template> 

<script>

  import moment from "moment";
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import DeleteConfirm from '@/components/dialog/DeleteConfirmDialog';
  import BankBranchDialog from '@/components/dialog/BankBranchDialog';
  import  {
            DxTreeList,
            DxSelection,
            DxColumn
          } from 'devextreme-vue/tree-list';
  
  import DataGridView from '@/components/control/DataGridView'

  export default {
    layout: 'default',
    middleware: 'user',
    /*--------------- components ------------------------------*/
    components: 
    {  DatePicker: () => import("@/components/control/DatePicker"),
       DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
       partnerDialog: () => import("@/components/dialog/PartnerDialog"),
       DeleteConfirm,
       DataGridView,
       BankBranchDialog
    },
    /*--------------- data ------------------------------*/
    data: () => ({
          actionDialog:false,
          deleteDialog:false,
          companyList:[],
          selectedCompany: 'ALL',
         // reportList:[],
          lstReport:'0',
          base_date:'',
        
          dataList:[],
          ccylist:[],
          selectList:[],
          beforeDataUpdate:[],
          txtPartnerID: "",
          txtPartnerName: "",
          txtPartnerPK: "",
          txtPartnerID_NM:"",
          txtAccountNo: "",
          use_yn: "Y",
          multiselect: false,
          selectedRow:{},
    }),
    /*--------------- created ------------------------------*/
    created() 
    {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.getCompanyList();
      this.getccy();
     
    },
    /*--------------- created ------------------------------*/
    computed:
    {
        user: function()
        {
          return this.$store.getters["auth/user"];
        },
        
        limitHeight() { return this.windowHeight - 220 },
        reportList() {
          return [
            { PK: "0", TEXT: this.$t("all_of_entries") },
            { PK: "1", TEXT: this.$t("selected_entry") },
          ];
      },
    },
    /*--------------- watch ------------------------------*/
    watch:
    {
        selectedCompany(value)
        {
          if(value && this.isProcess== false)
          {
            this.isProcess= true;
            this.onSearch();
          }
        },
    },
    /*--------------- mounted ------------------------------*/
    mounted()
    {

    },
    /*--------------- methods ------------------------------*/
    methods: 
    {
        /*--------------- getCompanyList ------------------------------*/
        async getCompanyList() 
        {
            const dso = {
              type: 'list',
              selpro: 'SYS_SEL_LIST_COMPANY',
              para: [ this.user.PK ]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
              this.companyList = result;
              this.selectedCompany = this.companyList[0].PK;
            } else {
              this.companyList = [];
              this.selectedCompany = "";
            }
        },
        /*-------openPartnerDialog ---------------*/
        openPartnerDialog() {
          this.$refs.partnerDialog.dialogIsShow = true;
        },
        /*-------mappingPartner ---------------*/
        mappingPartner(item) 
        {
          this.txtPartnerID_NM = item.PARTNER_ID + ' - ' +item.PARTNER_NAME;
          this.txtPartnerID = item.PARTNER_ID ;
          this.txtPartnerName = item.PARTNER_NAME;
          this.txtPartnerPK = item.PK;
        },
        /*-------openDialog ---------------*/
        openDialog(row)
        {
            if (row.column.dataField === "CUST_ID" ||row.column.dataField === "CUST_NM"  ) 
            {
              this.$refs.grdpartnerDialog.dialogIsShow = true;
              this.selectedRow = { ...row };
            } else if (row.column.dataField === "BEDEFI_BANK_NM") {
              this.$refs.grdpartnerDialog2.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
            else if (row.column.dataField === "BRANCH_CODE" || row.column.dataField === "BEDEFI_BANK_CODE") {
              this.$refs.branchDialog.dialogIsShow = true;
              this.selectedRow = { ...row };
            }
        },
        
         /*-------mappingBank for grid ---------------*/
         mappingBankgrd(item) 
         {
              const idx = this.dataList.findIndex(
                x => x.PK === this.selectedRow.data.PK
              );
              if (idx > -1) {
                 
                this.dataList[idx].BRANCH_CODE = item.BANK_CODE;
                this.dataList[idx].BEDEFI_BANK_CODE = item.BANK_CODE.substring(2,5);
                this.dataList[idx].BEDEFI_BANK_NM = item.BANK_NAME;
                if (this.dataList[idx]._rowstatus !== "INSERT") {
                  this.dataList[idx]._rowstatus = "UPDATE";
                }
              }
         },
        /*-------mappingPartner for grid ---------------*/
         mappingPartnergrd(item) 
         {
              const idx = this.dataList.findIndex(
                x => x.PK === this.selectedRow.data.PK
              );
              if (idx > -1) {
                this.dataList[idx].CUST_ID = item.PARTNER_ID;
                this.dataList[idx].CUST_NM = item.PARTNER_NAME;
                this.dataList[idx].BEDEFI_NM = item.PARTNER_NAME;
                this.dataList[idx].CUST_PK=item.PK;
                if (this.dataList[idx]._rowstatus !== "INSERT") {
                  this.dataList[idx]._rowstatus = "UPDATE";
                }
              }
         },
        /*-------mappingPartner for grid ---------------*/
         mappingPartnergrd2(item) 
         {
              const idx = this.dataList.findIndex(
                x => x.PK === this.selectedRow.data.PK
              );
              if (idx > -1) {
             
                this.dataList[idx].BEDEFI_BANK_NM = item.PARTNER_NAME;
              
                if (this.dataList[idx]._rowstatus !== "INSERT") {
                  this.dataList[idx]._rowstatus = "UPDATE";
                }
              }
         },
        /*--------------- get report list ------------------------------*/
        async getccy() 
        {
            const dso_ccy_list = { type: 'list', selpro: 'sys_sel_common_code', para: [ this.selectedCompany,  'ACAB0110' ] }
            this.ccylist = await this._dsoCall(dso_ccy_list, 'select', false)
        }, 
        /*--------------- onSearch------------------------------*/
        async onSearch() 
        {
            const dso = {
              type: 'grid',
              selpro: 'ac_sel_6020030_1',
              para: [ this.selectedCompany, this.txtPartnerPK,this.txtAccountNo,this.use_yn ]
            
            };
            this.dataList = await this._dsoCall(dso, "select", false);
        
        },
        /*--------------- addNew------------------------------*/
        addNew() 
        {
              let newRow = { 
                            _rowstatus:'INSERT', 
                            PK: 0,
                            NO:''                      ,
                            CUST_ID:this.txtPartnerID     ,
                            CUST_NM:this.txtPartnerName   ,
                            BEDEFI_NM:this.txtPartnerName ,
                            BEDEFI_BANK_NM:''          ,
                            BRANCH:''                  ,
                            ACCOUNT_NO:''              ,
                            CCY:''                     ,
                            REMARK:''                  ,
                            CUST_PK:this.txtPartnerPK    ,
                            TCO_COMPANY_PK:this.selectedCompany  ,
                            CONFIRM_YN:'N'              ,
                            FROM_DT:''                 ,
                            TO_DT:''                   ,
                            USE_YN:'Y'                  , 
                            ADDRESS:''                 ,
                            CITY:''                    ,
                            BRANCH_CODE:''             ,
                            BEDEFI_BANK_CODE:''    
                          };
      
              this.dataList.unshift(newRow);
        },
        /*--------------- onDeleteCf------------------------------*/
        onDeleteCf()
        {
             this.deleteDialog = true;
        },
        /*--------------- onDelete------------------------------*/
        onDelete()
        {
            for(let i = 0 ;i < this.dataList.length; i++)
            {
              if(this.selectList.includes(this.dataList[i].PK))
              {
              // this.dataList[i].USER_PK=this.getUser.PK;
                this.dataList[i]._rowstatus = "DELETE";
              }
            }
            this.onSave();
        },
        /*--------------- onSave------------------------------*/
        onSave()
        {
            this.$refs.grid_RATE.instance.saveEditData().then(async () => 
            {
                const dso={
                            type:'grid',
                            selpro:'ac_sel_6020030_1',
                            updpro:'ac_upd_6020030_2',
                            para:  [ this.selectedCompany, this.txtPartnerPK,this.txtAccountNo,this.use_yn ],
                            elname: [
                                       '_rowstatus'        , 
                                        'PK'               ,
                                        'NO'               ,
                                        'CUST_ID'          ,
                                        'CUST_NM'          ,
                                        'BEDEFI_NM'        ,
                                        'BEDEFI_BANK_NM'   ,
                                        'BRANCH'           ,
                                        'ACCOUNT_NO'       ,
                                        'CCY'              ,
                                        'REMARK'           ,
                                        'CUST_PK'          ,
                                        'TCO_COMPANY_PK'   ,
                                        'CONFIRM_YN'       ,
                                        'FROM_DT'          ,
                                        'TO_DT'            ,
                                        'USE_YN'           ,
                                        'ADDRESS'          ,
                                        'CITY'             ,
                                        'BRANCH_CODE'      ,
                                        'BEDEFI_BANK_CODE' ,    
                              ],   //type array[]
                            data: this.dataList,  //array json          
                          }
                const result = await this._dsoCall(dso, "update", true);
                if(result)
                {
                     this.dataList = result;
                }
            });
        },
        /*--------------- onSelectionChanged------------------------------*/
        onSelectionChanged({ selectedRowKeys })
        {
            this.selectList = selectedRowKeys;
        },
        /*--------------- valueChanged------------------------------
        valueChanged(e, colName, rowIndex) 
        {
            const newValue = e.value ? 'Y' : 'N'
            this.changeValue(newValue, colName, rowIndex, true)
        },*/
        valueChanged(e, colName, rowPK) {
           const newValue = e ? 'Y' : 'N'
           //console.log(newValue);
          this.changeValue(newValue, colName, rowPK, true)         
        },
        /*--------------- changeValue------------------------------*/
        changeValue(value, key, pk, isModified) {
            this.dataList.map((item, index) => {
              if(item.PK === pk) {
                this.$set(item, key, value)
                if(isModified && item.PK) {
                  if(item._rowstatus === "") {
                    item._rowstatus = "UPDATE"
                  }
                  
                }
              }
            })

          },      
        /*--------------- onCellChanged------------------------------*/
        onCellChanged(data) 
        {
            let afterUpdateData = data.data;
            let bCheck= JSON.stringify(this.beforeDataUpdate) === JSON.stringify(afterUpdateData) ; // check change data

            if(!bCheck)
            {
              for(let i = 0 ;i < this.dataList.length; i++)
              {
                if(data.data.PK === this.dataList[i].PK && data.data.PK> 0)
                {
                  this.dataList[i]._rowstatus = "UPDATE";
                  break;
                }
              }
            }
            this.beforeDataUpdate=[];
        },
       //===========================================================================================================
      async onExportExcel(){
          let pa = [this.selectedCompany];  
          var Company_info  = this.companyList.find(x => x.PK == this.selectedCompany);  
          let report_no = this.lstReport;      
          let excel = [];
          let report_path = "";
          let report_name = "";
          let l_company = Company_info.TEXT;
          let l_prinf_date = moment().format("DD/MM/YYYY");
          switch(report_no) { 
            case "0": {
              console.log('test');
              report_path = "report/60/20/rpt_6020030_1.xlsx";
              report_name = "rpt_6020030_1"+"_"+this.user.USER_ID+".xlsx";
              excel = [
                {
                  sheet: 1,
                  insertRange: [
                    { range: "A1:V4", data: { COMPANY : l_company, PRINF_DATE : l_prinf_date}},//header
                  ],
                  insertRows: [
                    {   
                      startRow: 7, proc: "AC_RPT_6020030_1", params: [...pa],  subStyle: { font : {   bold: true   } } 
                    },
                  ],
                },
              ];
              break;
            }
          }
          if(!report_path) {
            this.showNotification(
                "danger",
                this.$t("please_select_report"),
                "",
                4000
              );
            return;
          }

          this.isProcessing = true;

          const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
          if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
          } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
          }
          this.isProcessing = false;
      }
    }
  }
</script>
