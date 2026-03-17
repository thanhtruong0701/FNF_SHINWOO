<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters class="pl-1 pr-1 pb-2 pt-3">
    <v-col cols="12"> 
      <v-row >
        <v-col cols="12">
          <v-card>
            <v-row dense>
              <v-col cols="2">
                  <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col cols="1">
                  <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" :text_all="$t('all')"  />
              </v-col> 
              <v-col cols="1">
                  <BaseInput :label="$t('seq')" v-model="txt_Seq" mandatory/>
              </v-col>
              <v-col cols="2">
                  <BaseInput :label="$t('voucher_no')" v-model="txt_VoucherNo"/>
              </v-col>
               <v-col cols="2">
                  <BaseInput :label="$t('po_no')" v-model="txt_PoNo"/>
              </v-col> 
              <v-col cols="1"> 
                  <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" /> 
              </v-col> 
              <v-col cols="1">
                  <date-picker :defaultType="'startOfMonth'" :isClearable="true" :isDisabled="false" :label="$t('pay_date')" @returnValue="dt_PayDate = $event"></date-picker>
              </v-col>
              <v-col cols="2" align="center">
                 <div class="d-flex">
                    <v-checkbox dense hide-details class="my-0 py-0 pr-2 pt-2"  :label="$t('all')" true-value="Y" false-value="N"   v-model="chk_All"></v-checkbox>
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="OnClick('SEARCH')" /> 
                    <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="OnClick('PRINT')" /> 
                </div>
              </v-col>
            </v-row>
            <v-row  dense >
                  <v-col cols="1">
                      <date-picker :defaultType="'startOfMonth'" :isClearable="true" :isDisabled="false" :label="$t('pay_due_date')" @returnValue="dt_PayDueDateFrom = $event"></date-picker>
                  </v-col>
                  <v-col cols="1">
                      <date-picker :defaultType="'today'" :isClearable="true" :isDisabled="false"   @returnValue="dt_PayDueDateTo = $event"></date-picker>
                  </v-col> 
                  <v-col cols="3">
                    <v-text-field dense :readonly="true" hide-details :label="$t('customer')" v-model="txt_Customer">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="OnClick('CUSTOMER')">mdi-window-restore</v-icon>
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="txt_Customer = '', txt_CustomerPk = ''">mdi-eraser</v-icon>
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>  
                  <v-col cols="3">
                    <v-text-field dense :readonly="true" hide-details :label="$t('style_no')" v-model="txt_Style">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="OnClick('STYLE')">mdi-window-restore</v-icon>
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="txt_Style = '', txt_StylePk = ''">mdi-eraser</v-icon>
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <v-col cols="2">
                      <BaseInput :label="$t('ci_invoice')" v-model="txt_CiInvoice"/>
                  </v-col> 
                  <v-col cols="2"  >
                    <div class="d-flex"> 
                      <BaseButton icon_type="add_new"  :btn_text="$t('new')" @onclick="OnClick('ADD')" />
                      <BaseButton icon_type="update"   :btn_text="$t('update')" @onclick="OnClick('SAVE')" /> 
                      <BaseButton icon_type="merge"    :btn_text="$t('merge')" @onclick="OnClick('MERGE')"  v-show="false"/> 
                    </div>
                  </v-col>
            </v-row>
            <v-row dense> 
                  <v-col cols="1">
                      <date-picker :defaultType="'startOfMonth'" :isClearable="true" :isDisabled="false" :label="$t('pay_date')" @returnValue="dt_PayDateFrom = $event"></date-picker>
                  </v-col>
                  <v-col cols="1">
                      <date-picker :defaultType="'today'" :isClearable="true" :isDisabled="false"   @returnValue="dt_PayDateTo = $event"></date-picker>
                  </v-col> 
                  <v-col cols="3">
                    <v-text-field dense :readonly="true" hide-details :label="$t('account_cd')" v-model="txt_Account">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="OnClick('ACCOUNT')">mdi-window-restore</v-icon>
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="txt_Account = '', txt_AccountPk = ''">mdi-eraser</v-icon>
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <v-col cols="3">
                    <v-text-field dense :readonly="true" hide-details :label="$t('pl')" v-model="txt_Pl">
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="OnClick('PL')">mdi-window-restore</v-icon>
                          </template>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon v-on="on" :color="currentTheme" @click="txt_Pl = '', txt_PlPk = ''">mdi-eraser</v-icon>
                          </template>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col> 
                  <v-col cols="2">
                      <BaseInput :label="$t('quantity')" v-model="txt_Quantity"/>
                  </v-col> 
                  <v-col cols="2" class="pl-5 pt-3">
                    {{$t('total')}} &nbsp;<b style="color:red">{{txt_TotalRow}}</b> &nbsp;{{$t('vouchers')}} 
                  </v-col>
            </v-row> 
             <v-row dense > 
                  <v-col cols="2">
                      <BaseInput :label="$t('trans_amt')" v-model="txt_TransAmt"/>
                  </v-col>
                   <v-col cols="2">
                      <BaseInput :label="$t('book_amt')" v-model="txt_BookAmt"/>
                  </v-col>
             </v-row>
          </v-card>
        </v-col>
      </v-row>
      <v-row  dense>
          <v-col cols="2"></v-col>
          <v-col cols="1">
            <v-sheet class="mx-auto rounded" color="#008B8B" height="25" ></v-sheet> 
          </v-col>
          <v-col cols="2">
            <b>----&nbsp;{{$t('total_balance')}}&nbsp;----</b>
          </v-col>  
          <v-col cols="1">
            <v-sheet class="mx-auto rounded" color="#FF2FAD" height="25" ></v-sheet> 
          </v-col>
          <v-col cols="2">
            <b>----&nbsp;{{$t('received')}}&nbsp;----</b>
          </v-col>  
          <v-col cols="1">
            <v-sheet class="mx-auto rounded" color="#ADFF2F" height="25" ></v-sheet> 
          </v-col>
          <v-col cols="2">
            <b>----&nbsp;{{$t('remain_balance')}}&nbsp;----</b>
          </v-col> 
          <v-col cols="1"></v-col>
          
      </v-row>
      <v-row dense>
        <v-col cols="12" class=" pt-1">
            <DataGridView ref="gridData" :header="[  
                                                {dataField: 'SEQ',              caption: this.$t('seq') ,                 allowEditing: false  },  
                                                {dataField: 'VOUCHER_TYPE',    caption: this.$t('voucher_type') ,        allowEditing: false },  
                                                {dataField: 'VOUCHERNO',       caption: this.$t('voucherno') ,           allowEditing: false },  
                                                {dataField: 'TR_DATE',         caption: this.$t('tr_date') ,             allowEditing: false,     dataType:'date' },  
                                                {dataField: 'SIGN_DATE',       caption: this.$t('sign_date') ,           allowEditing: false,     dataType:'date' },  
                                                {dataField: 'VOUCHERNO_APP',   caption: this.$t('voucherno_app') ,       allowEditing: false },   
                                                {dataField: 'PARTNER_NAME',    caption: this.$t('partner_name') ,        allowEditing: false },  
                                                {dataField: 'TR_CCY',          caption: this.$t('tr_ccy') ,              allowEditing: false },  
                                                {dataField: 'TR_RATE',         caption: this.$t('tr_rate') ,             allowEditing: false ,   dataType:'number'}, 
                                                {dataField: 'TR_FAMT',         caption: this.$t('tr_famt'),              allowEditing: true,   dataType:'number', formatFloat: 2},  
                                                {dataField: 'TR_AMT',          caption: this.$t('tr_amt'),               allowEditing: true ,   dataType:'number' },  
                                                {dataField: 'QTY',             caption: this.$t('qty'),                  allowEditing: false, formatFloat: 2 },  
                                                {dataField: 'BK_RATE',         caption: this.$t('bk_rate'),              allowEditing: false },  
                                                {dataField: 'ORDER_NO',        caption: this.$t('order_no'),             allowEditing: false },
                                                {dataField: 'STYLE_NAME',      caption: this.$t('style_name'),           allowEditing: false },      
                                 ]" 
                                sel_procedure="AC_SEL_6060025_01_NOCACHE" 
                                :filter_paras="[ this.sel_Company, this.sel_Status, this.txt_Seq, this.dt_PayDueDateFrom, this.dt_PayDueDateTo, this.dt_PayDateFrom, this.dt_PayDateTo, this.txt_CustomerPk,
                                                  this.txt_VoucherNo, this.txt_PlPk, this.sel_Type, this.txt_Style, this.txt_CiInvoice, this.txt_PoNo, this.txt_Quantity, this.chk_All, this.txt_AccountPk, this.txt_TransAmt, this.txt_BookAmt ]" 
                                upd_procedure="AC_UPD_6060025_INSTALLMENT" 
                                :update_paras="['SEQ','TR_FAMT','TR_AMT','TAC_CARECV_PK','TAC_HGTRD_PK','QTY']"
                                :max_height="limitHeight"                                 
                                select_mode="Multiple"
                                @cellClick ="OnAfterEdit" 
                                @row-updated="onCheckUpdated"
                                @cellDblClick="OnDoubleClick('MODIFY_POP')"
                                @onRowPrepared="onRowPrepared"
                                />
        </v-col>
      </v-row>
    </v-col>
  </v-row> 
  <!-- ================================================================= POPUP ======================================================================================= -->
   
  <!-- ================================================================= POPUP ======================================================================================= -->
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partner-dialog ref="partnerDialog"   @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true"/> 
  <account-dialog ref="accountDialog"   @returnAccountInfo="handleReturnedAccCode" />
  <pl-unit-dialog ref="plUnitDialog"    @returnPlUnitInfo ="handleReturnedPlUnit" /> 
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
  /*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
  import DynamicDialog        from "@/components/dialog/DynamicDialog";
  import AlertDialog          from "@/components/dialog/AlertDialog"; 
  import PartnerDialog        from "@/components/dialog/PartnerDialog";
  import PartnerConfirmDialog from '@/components/dialog/BusPartnerConfirmDialog'; 
  import AccountDialog        from '@/components/dialog/AccountDialog';
  import PlUnitDialog         from '@/components/dialog/PlUnitDialog'; 
  import ItemAccountDialog    from "@/components/dialog/ItemAccountDialog";
import { Row } from 'jspdf-autotable';
  
  /*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
  export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: 
    {
        AlertDialog,
        DynamicDialog, 
        PartnerDialog,
        PartnerConfirmDialog,
        AccountDialog,
        ItemAccountDialog,
        PlUnitDialog
    },
    /*############### data ####################*/
    data: () =>
      ({
          dynamicHeader   : [],
          codeLabel       : "",
          nameLabel       : "",
          dialogTitle     : "",
          procedure       : "",
          moreParas       : null,
          autoSearch      : false,
          action_dlg      : "", 

          sel_Company     : "",
          cbo_Company     : [], 
          sel_Type        : "",
          cbo_Type        : [],
          sel_Status      : "",
          cbo_Status      : [],
          txt_Seq         : "",
          txt_VoucherNo   : "",
          txt_PoNo        : "",
          dt_PayDate      : "",
          chk_All         : "N",
          dt_PayDueDateFrom : "",
          dt_PayDueDateTo   : "",
          txt_Customer      : "",
          txt_CustomerPk    : "",
          txt_Style       : "",
          txt_StylePk     : "",
          txt_CiInvoice   : "",
          dt_PayDateFrom  : "",
          dt_PayDateTo    : "",
          txt_Account     : "",
          txt_AccountPk   : "",
          txt_Pl          : "",
          txt_PlPk        : "",
          txt_Quantity    : "",
          txt_TotalRow    : "0", 
          txt_TransAmt    : "",
          txt_BookAmt    : "",
      }),
    /*############### created #######################*/
    created() 
    { 
         this.getCompanyList();
         this.getStatus();
         this.getType();  
         this.getDefault() ;       
    }, 
    /*############### watch ######################*/
    watch: 
    { 

    },
    /*############### computed ######################*/
    computed: 
    {
        user()          {return this.$store.getters["auth/user"]},
        limitHeight()   {return (this.windowHeight - 340)},        

    },
    /*############### mounted #######################*/
    mounted()
    { 
        this.sel_Company = this.user.TCO_COMPANY_PK; 
    },
    /*############### methods #######################*/
    methods:
    {
        async getCompanyList() 
        {
            const dso = { type: "list", selpro: "sys_sel_list_company", para: [this.user.PK] };
            const result = await this._dsoCall(dso, "select", false);
            if (result) { this.cbo_Company = result; this.sel_Company = this.cbo_Company[0].PK; }
            
        },
        async getDefault() 
        {
           const result1 = await this._callProcedure("ac_sel_account_default", [ this.sel_Company, "131100" ])   ;
            if (result1.length > 0) {
                this.txt_AccountPk = result1[0].PK; 
                this.txt_Account = result1[0].AC_CD+"-"+result1[0].AC_NM;
            }
        },
        getStatus()
        { 
              this.cbo_Status = [{CODE:'N',NAME:this.$t("unconfirm")},{CODE:'Y',NAME:this.$t("confirm")}];
        },
        getType()
        { 
              this.cbo_Type = [{CODE:'SE',NAME:this.$t("slip_entry")},{CODE:'AR',NAME:this.$t("a/r")}];
        },
        OnClick(obj)
        {
            switch(obj)
            {
                case "SEARCH":
                    this.$refs.gridData.loadData();
                break;
                case "MERGE":
                    this.OnMerge();
                break;
                case "SAVE":
                    this.OnSave();
                break;
                case "ADD":
                    this.OnNew(); 
                break;
                case "CUSTOMER":
                    this.$refs.partnerDialog.dialogIsShow = true;
                break;
                case "ACCOUNT":
                    this.$refs.accountDialog.dialogIsShow = true;
                break;
                case "PL":
                    this.$refs.plUnitDialog.dialogIsShow = true;
                break;
                
            }
        },
        async OnMerge()
        {
          var item = this.$refs.gridData.getSelectRowsData();
          if ((item.length > 0) && (item[1].SEQ!= ''))
            {
                var txttac_carecv_pk   = item[0].TAC_CARECV_PK; //tac_carecv_pk
                var txttac_carecv_pk_2 = item[1].TAC_CARECV_PK; //tac_carecv_pk
                const dso = {
                                type: "process",
                                updpro: "AC_PRO_6060025_COLLECT_MERGE",
                                para: [txttac_carecv_pk, txttac_carecv_pk_2]
                            };
                  const result = await this._dsoCall(dso, "process", false);
                  this.OnClick("SEARCH");
            }
            else
            {
                this.$refs.alertDialog.showAlert("warning", "", "YOU_DO_NOT_MERGE_ROW"); 
                return;
            } 
        },
        OnSave()
        {
           var item = this.$refs.gridData.getDataSource();
            if (item.length == 3)
            {
                 
                var tr_famt = Number(item[1].TR_FAMT);
                var tr_amt = Number(item[1].TR_AMT);
                if (tr_famt == "" && tr_amt == "")
                {
                    this.$refs.alertDialog.showAlert("warning", "", "PLEASE_INPUT_SPLIT_AMOUNT"); 
                    return;
                }             
                this.$refs.gridData.saveData(); 
                this.OnClick("SEARCH");
            }
        },
        OnNew()
        {
            if (this.$refs.gridData.getDataSource().length != 1)
            {
                this.$refs.alertDialog.showAlert("warning", "", "PLEASE_SELECT_ONE_ROW_TO_INSTALL");  
                return;
            }
            var data_row = this.$refs.gridData.getDataSource();
            
            for (let i =0 ; i <2 ; i++)
            {               
                         this.$refs.gridData.addRowStruct({
                            SEQ : data_row[0].SEQ,             
                            VOUCHER_TYPE : data_row[0].VOUCHER_TYPE,    
                            VOUCHERNO : data_row[0].VOUCHERNO ,       
                            TR_DATE : data_row[0].TR_DATE,         
                            SIGN_DATE : data_row[0].SIGN_DATE,       
                            VOUCHERNO_APP : data_row[0].VOUCHERNO_APP,   
                            PARTNER_NAME : data_row[0].PARTNER_NAME,    
                            TR_CCY : data_row[0].TR_CCY,          
                            TR_RATE : data_row[0].TR_RATE,         
                            TR_FAMT :0,         
                            TR_AMT :0,           
                            TAC_CARECV_PK : data_row[0].TAC_CARECV_PK,   
                            TAC_HGTRD_PK : data_row[0].TAC_HGTRD_PK,    
                            QTY : data_row[0].QTY,             
                            BK_RATE : data_row[0].BK_RATE,         
                            ORDER_NO : data_row[0].ORDER_NO,        
                            STYLE_NAME : data_row[0].STYLE_NAME,
                            BOOK_CCY : data_row[0].BOOK_CCY,
                            EDIT_YN : data_row[0].EDIT_YN
                        });
                     
          
            } ; 
              data_row = this.$refs.gridData.getDataSource();
               for (let i =0 ;i< data_row.length  ; i++)
            {  
                   if(i!=1)
                         {
                           data_row[i]._rowstatus = "";
                            data_row[i].EDIT_YN = "N";
                         }
                    else{
                       data_row[i]._rowstatus = "i";
                       data_row[i].EDIT_YN = "Y";
                    }
                    
            }
            // data_row[1].rowElement.style.backgroundColor = '#FF2FAD';
            // data_row[2].rowElement.style.backgroundColor = '#ADFF2F';


        },
        onRowPrepared(e)
        {
            if(e.dataIndex ===0)
            {
              e.rowElement.style.backgroundColor = '#008B8B';
              var cell_arr = e.rowElement.children;
              for (let i =0 ; i<cell_arr.length; i++ )
              {
                 e.rowElement.children[i].allowEditing = false;
              }
            }
            if(e.dataIndex ===1)
            {
            e.rowElement.style.backgroundColor = '#FF2FAD';  
             var cell_arr = e.rowElement.children;
              for (let i =0 ; i<cell_arr.length; i++ )
              {
                 e.rowElement.children[i].allowEditing = true;
              }           
            }
             if(e.dataIndex ===2)
            {
            e.rowElement.style.backgroundColor = '#ADFF2F';
             var cell_arr = e.rowElement.children;
              for (let i =0 ; i<cell_arr.length; i++ )
              {
                 e.rowElement.children[i].allowEditing = false;
              }
            }
       
        },
        handleReturnedPartner(data) 
        {
         
            this.txt_CustomerPk = `${data.PK}`; 
            this.txt_Customer = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`; 
           
        },
        handleReturnedAccCode(data) 
        {
            this.txt_AccountPk = data.PK;
            this.txt_Account = `${data.AC_CD} - ${data.AC_NM}`;
        },   
        handleReturnedPlUnit(data) 
        {
            this.txt_PlPk = data.PK
            this.txt_Pl = `${data.PL_CD} - ${data.PL_NM}`
        },
        onSelectItemAccount(item)
        {
     
           
        } ,
         
      onCheckUpdated(row, colName) {
        
            var dataList = this.$refs.gridData.getDataSource(); 
          
           if ((colName === "TR_FAMT" ) && row.data.EDIT_YN ==="Y"  ) {
              var tr_ccy ='';
              var tr_ccy_book ='';
              var tr_rate_book =1;
              var tr_famt = Number(dataList[0].TR_FAMT);
              var tr_amt  = Number(dataList[0].TR_AMT);
              var tr_rate = Number(dataList[0].TR_RATE);
              var dr_famt = Number(row.data.TR_FAMT);//current
              var dr_amt ='';

              if(dataList.length == 3){   

               tr_ccy          = row.data.TR_CCY;
               tr_ccy_book     = row.data.BOOK_CCY;
               tr_rate_book    = row.data.BK_RATE;
    
              if(tr_ccy ==tr_ccy_book )
                {
                  if (dr_famt =="")
                  {
                    dataList[1].TR_FAMT ="";
                    dataList[1].TR_AMT ="";
                    dataList[2].TR_FAMT ="";
                    dataList[2].TR_AMT ="";                    
                  }
                  if ((Number(dr_famt) >= Number(tr_famt) && Number(tr_famt) >0) || (Number(dr_famt) <= Number(tr_famt) && Number(tr_famt) <0))
                      {
                      this.$refs.alertDialog.showAlert("warning", "", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                      dataList[1].TR_FAMT ="";
                      dataList[1].TR_AMT ="";
                      dataList[2].TR_FAMT ="";
                      dataList[2].TR_AMT ="";
                      return;
                  }
              
                  dataList[1].TR_AMT = dr_famt;
                  dataList[2].TR_FAMT = tr_famt - dr_famt;
                  dataList[2].TR_AMT = tr_amt - dr_famt;
    
                }//diff ccy
                else
                {
                  if ((Number(dr_famt) >= Number(tr_famt) && Number(tr_famt) >0) || (Number(dr_famt) <= Number(tr_famt) && Number(tr_famt) <0) )
                  {
                      this.$refs.alertDialog.showAlert("warning", "", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                        dataList[1].TR_FAMT ="";
                        dataList[1].TR_AMT ="";
                        dataList[2].TR_FAMT ="";
                        dataList[2].TR_AMT ="";   
                          return;                    
                  }

                  dr_amt = dr_famt*(tr_rate/tr_rate_book);
                  dataList[1].TR_AMT = dr_amt;

                  if (tr_ccy=='VND')				
                  {
                      dataList[2].TR_FAMT = tr_famt - dr_famt;
                      dataList[2].TR_AMT = tr_amt - dr_famt;
                  }else
                  {
                      dataList[2].TR_FAMT = tr_famt - dr_famt;
                      dataList[2].TR_AMT = (tr_famt - dr_famt)*(tr_rate/tr_rate_book);//tr_amt - dr_famt;
                  }
                }
            }//
           
          }// if lenght
          if ((colName === "TR_AMT" ) && row.data.EDIT_YN =="Y"  ){
                  var tr_amt  = Number(dataList[0].TR_AMT);
                  var tr_rate = Number(dataList[0].TR_RATE);

                  var dr_amt = Number(row.data.TR_AMT) ;
                 // var l_tr_qty = dataList[0].QTY;
                 // var l_dr_qty = row.QTY;//current
                   if ((Number(dr_amt) >= Number(tr_amt) && Number(tr_amt) >0)  || (Number(dr_amt) <= Number(tr_amt) && Number(tr_amt) <0 ))
                   {
                       this.$refs.alertDialog.showAlert("warning", "", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                       dataList[2].TR_AMT ="";
                        return;
                   }
                  dataList[2].TR_AMT = this._formatNumber( tr_amt - dr_amt, 0);
                 // dataList[2].QTY = l_tr_qty - l_dr_qty;
           }         
      },
        OnAfterEdit(row)        {
           /* console.log("feild:" + row.column.dataField);
            console.log("edit:" + row.data.EDIT_YN);
           var dataList = this.$refs.gridData.getDataSource(); 
          
           if ((row.column.dataField === "TR_FAMT" ) && row.data.EDIT_YN ==="Y"  ) {
              var tr_ccy ='';
              var tr_ccy_book ='';
              var tr_rate_book =1;
              var tr_famt = dataList[0].TR_FAMT;
              var tr_amt  = dataList[0].TR_AMT;
              var tr_rate = dataList[0].TR_RATE;
              var dr_famt = row.data.TR_FAMT;//current
              var dr_amt ='';
              var l_tr_qty = dataList[0].QTY;
              var l_dr_qty = row.data.QTY;//current

              if(dataList.length == 3){            
               tr_ccy          = row.data.TR_CCY;
               tr_ccy_book     = row.data.BOOK_CCY;
               tr_rate_book    = row.data.BOOK_RATE;

              if(tr_ccy ==tr_ccy_book )
              {
                 if (dr_famt =="")
                  {
                    dataList[1].TR_FAMT ="";
                    dataList[1].TR_AMT ="";
                    dataList[2].TR_FdAMT ="";
                    dataList[2].TR_AMT ="";
                  }
                  if  ((dr_famt >= tr_famt && tr_famt >0) || (dr_famt <= tr_famt && tr_famt <0))
                    {
                        this.$refs.alertDialog.showAlert("warning", "Error", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                        dataList[1].TR_FAMT ="";
                        dataList[1].TR_AMT ="";
                        dataList[2].TR_FdAMT ="";
                        dataList[2].TR_AMT ="";
                    }
              
                       dataList[1].TR_AMT = dr_famt;
                       dataList[2].TR_FdAMT = tr_famt - dr_famt;
                       dataList[2].TR_AMT = tr_amt - dr_famt;
                    
                      l_tr_qty = dataList[0].QTY;
                      l_dr_qty = dataList[1].QTY;
                      dataList[2].QTY = l_tr_qty - l_dr_qty;
              }//diff ccy
              else
              {
                    if ((dr_famt >= tr_famt && tr_famt>0)||(dr_famt <= tr_famt && tr_famt<0) )
                    {
                        this.$refs.alertDialog.showAlert("warning", "Error", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                          dataList[1].TR_FAMT ="";
                          dataList[1].TR_AMT ="";
                          dataList[2].TR_FdAMT ="";
                          dataList[2].TR_AMT ="";                       
                    }
                          dr_amt = dr_famt*(tr_rate/tr_rate_book);
                       dataList[1].TR_AMT = dr_amt;
                       	if (tr_ccy=='VND')				
			                	{
                            dataList[2].TR_FdAMT = this._formatNumber( tr_famt - dr_famt, 0);
                            dataList[2].TR_AMT = this._formatNumber( tr_amt - dr_amt, 0);
                        }else
                        {
                            dataList[2].TR_FdAMT = this._formatNumber( tr_famt - dr_famt, 2);
                            dataList[2].TR_AMT = this._formatNumber( tr_amt - dr_amt, 2);
                        }
                      
                       dataList[2].TR_AMT = tr_amt - dr_famt;
                    
                      l_tr_qty = dataList[0].QTY;
                      l_dr_qty = row.data.QTY;
                      dataList[2].QTY = l_tr_qty - l_dr_qty;

              }
           }//
           
         }// if lenght
          if ((row.column.dataField === "TR_AMT" ) && row.data.EDIT_YN =="Y"  ){
                  var tr_amt  = dataList[0].TR_AMT;
                  var tr_rate = dataList[0].TR_RATE;

                  var dr_amt = row.TR_AMT ;
                  var l_tr_qty = dataList[0].QTY;
                  var l_dr_qty = row.QTY;//current
                   if ((dr_amt >= tr_amt && tr_amt >0)  || (dr_amt >= tr_amt && tr_amt <0 ))
                   {
                       this.$refs.alertDialog.showAlert("warning", "Error", "SPLIT_AMOUNT_MUST_BE_LESS_THAN_ORIGINAL_AMOUNT");                         
                       dataList[2].TR_AMT ="";
                   }
                  dataList[2].TR_AMT = this._formatNumber( tr_amt - dr_amt, 0);
                  dataList[2].QTY = l_tr_qty - l_dr_qty;
           }*/
        } ,// if column
        OnDoubleClick ()
        {

        }

    }
  };
  /*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
