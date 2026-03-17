<template>  
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Change_Owner_Entry" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('change_owner_entry') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-row no-gutters>     
              <v-col md="12" class="pa-1">       
                <v-row no-gutters>
                  <v-col md="12">
                    <v-card class="pa-2 pt-0" v-show="true">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                    
                            <v-row class="pt-1" align="center" justify="space-between"> 
                                <v-col md="2" class="pt-2">
                                  <v-select
                                      v-model="modelMaster.TCO_COMPANY_PK"
                                      :label="$t('company')"
                                      :items="dataList.lstCompany1"
                                      item-value="PK"
                                      item-text="TEXT"
                                      @change="onChangeField('lstCompany1')"
                                      dense                                      
                                      hide-details
                                  />
                                </v-col>
                                <v-col md="2" class="pt-2">
                                  <v-select
                                      v-model="modelMaster.TCO_BUSPLACE_PK"
                                      :label="$t('biz_center')"
                                      :items="dataList.lstBizCenter1"
                                      item-value="PK"
                                      item-text="TEXT"
                                      dense                                      
                                      hide-details
                                  />
                                </v-col>
                                  <v-col md="1" class="pt-1"  align="center">
                                    <b style="color:red; ">{{this.modelMaster.SLIP_STATUS}} </b>                                                         
                                  </v-col>                                       
                                  <v-col md="7" class="pt-0" align="right" justify="space-between">
                                    <v-row justify="end" class="mr-1">                                    
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')"/>
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnSaveMaster')"/>
                                      <BaseButton icon_type="approve" :btn_text="$t('confirm')" :disabled="modelMaster.STATUS=='3' || !_hasValue(modelMaster.PK)"  @onclick="onClickButton('btnSubmit')"/>
                                      <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="modelMaster.STATUS!='3'"  @onclick="onClickButton('btnCancel')"/>
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteMaster')"/>   
                                      <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="modelMaster.STATUS!='3'"  @onclick="onClickButton('btnPrint')" />
                                      <BaseButton icon_type="attach" :btn_text="$t('attach files')" :disabled="!_hasValue(modelMaster.PK)" @onclick="onClickButton('btnAttach')"  />
                                    </v-row>                                                                                                                                                                   
                                  </v-col>                                                                     
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.CO_NO"
                                    :label="$t('co_no')"                   
                                    dense
                                    hide-details
                                  />
                                </v-col>
                                <v-col md="2" class="pt-0">
                                 <date-picker
                                  :inputValue="modelMaster.CO_DATE"
                                  :label="$t('co_date')"
                                  @returnValue="modelMaster.CO_DATE = $event"
                                  placeholder=" "
                                  ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.NEW_DO_NO"
                                    :label="$t('new_do_no')"   
                                    readonly           
                                    dense
                                    hide-details
                                  >
                                  <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="!_hasValue(modelMaster.NEW_RO_NO)"
                                            @click="onClickLabel('DOEntry')"
                                            >mdi-border-color</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("Edit_RO") }}</span>
                                      </v-tooltip>                                      
                                    </template>
                                  </v-text-field>
                                </v-col>

                                <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.NEW_DO_DATE"
                                    :label="$t('new_do_date')"
                                    @returnValue="modelMaster.NEW_DO_DATE = $event"
                                     isDisabled
                                     placeholder=""
                                  ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.NEW_RO_NO"
                                    :label="$t('new_ro_no')"    
                                    readonly           
                                    dense
                                    hide-details
                                  >
                                  <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="!_hasValue(modelMaster.NEW_RO_NO)"
                                            @click="onClickLabel('ROEntry')"
                                            >mdi-border-color</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("Edit_RO") }}</span>
                                      </v-tooltip>                                      
                                    </template>
                                  </v-text-field>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.NEW_RO_DATE"
                                    :label="$t('new_ro_date')"
                                    @returnValue="modelMaster.NEW_RO_DATE = $event"                                    
                                    isDisabled
                                    placeholder=""
                                  ></date-picker>
                                </v-col>                                                                  
                            </v-row>                         
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="4" class="pt-0">
                                  <v-text-field
                                    :label="$t('from_consignor')"
                                    v-model="modelMaster.DO_PARTNER_NAME"
                                    @dblclick="onClickLabel('CUSTOMER01')"
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="itemsCount > 0"
                                            @click="onClickLabel('CUSTOMER01')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="itemsCount > 0"
                                            @click="onClearData('CUSTOMER01')"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("clear_data") }}</span>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                                </v-col>                                 
                                 <v-col md="2" class="pt-0">
                                  <v-text-field
                                    :label="$t('from_consigor_pic')"
                                    v-model="modelMaster.DO_CONSIG_PIC_NAME"
                                    @dblclick="onClickLabel('COSIGNOR_PIC1')"                                   
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClickLabel('COSIGNOR_PIC1')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClearData('COSIGNOR_PIC1')"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("clear_data") }}</span>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                                </v-col>  
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.DO_CONTACT_NO"
                                    :label="$t('from_contact_no')"                   
                                    dense
                                    hide-details
                                  />
                                </v-col>                                
                                 <v-col md="2" class="pt-0">  
                                  <date-picker
                                    :inputValue="modelMaster.OUT_PLAN_DATE"
                                    :label="$t('out_plan_date')"
                                    @returnValue="modelMaster.OUT_PLAN_DATE = $event"
                                    placeholder=" "
                                  ></date-picker> 
                                </v-col>                                                            
                                <v-col md="2" class="pt-0">
                                  <v-select                
                                    :label="$t('out_status')"
                                    v-model="modelMaster.OUT_STATUS"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="dataList.lstIncomeStatus01"  
                                    readonly             
                                    dense
                                    hide-details
                                  />
                                </v-col>                                      
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >                                                           
                                <v-col md="4" class="pt-0">
                                  <v-text-field
                                    :label="$t('to_consignor')"
                                    v-model="modelMaster.RO_PARTNER_NAME"
                                    @dblclick="onClickLabel('CUSTOMER02')"
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="itemsCount > 0"
                                            @click="onClickLabel('CUSTOMER02')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            :disabled="itemsCount > 0"
                                            @click="onClearData('CUSTOMER02')"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("clear_data") }}</span>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                                </v-col>                                                                  
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    :label="$t('to_consigor_pic')"
                                    v-model="modelMaster.RO_CONSIG_PIC_NAME"
                                    @dblclick="onClickLabel('COSIGNOR_PIC2')"                                   
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClickLabel('COSIGNOR_PIC2')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClearData('COSIGNOR_PIC2')"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("clear_data") }}</span>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                                </v-col>                                 
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.RO_CONTACT_NO"
                                    :label="$t('to_contact_no')"                   
                                    dense
                                    hide-details
                                  />
                                </v-col> 
                               
                                 <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.IN_PLAN_DATE"
                                    :label="$t('in_plan_date')"
                                    @returnValue="modelMaster.IN_PLAN_DATE = $event"
                                    placeholder=" "
                                  ></date-picker>   
                                </v-col>  
                                <v-col md="2" class="pt-0">
                                  <v-select                
                                    :label="$t('incoming_status')"
                                    v-model="modelMaster.INCOME_STATUS"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="dataList.lstIncomeStatus01"  
                                    readonly             
                                    dense
                                    hide-details
                                  />
                                </v-col>                         
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >             
                              <v-col md="6"  class="pt-0">
                                <v-text-field
                                    v-model="modelMaster.DO_ADDRESS"
                                    :label="$t('from_address')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                            
                              </v-col>   
                              <v-col md="6"  class="pt-0">
                                <v-text-field
                                    v-model="modelMaster.RO_ADDRESS"
                                    :label="$t('to_address')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                            
                              </v-col>                            
                                                                                                                                          
                            </v-row>  
                            <v-row class="pt-0"  align="center" justify="space-between" >                                          
                              <v-col md="10"  class="pt-0">
                                 <v-text-field
                                    v-model="modelMaster.DESCRIPTION"
                                    :label="$t('remark')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                              
                              </v-col> 
                              <v-col md="2"  class="pt-0">
                                <v-select                
                                    :label="$t('storage_type')"
                                    v-model="modelMaster.DO_STORAGE_TYPE"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="dataList.lstStorageType"  
                                    :disabled="itemsCount > 0"           
                                    dense
                                    hide-details
                                  />
                                </v-col>                                                                                                             
                            </v-row>    
                            <v-row class="pt-0"  align="center" justify="space-between" >                                          
                              <v-col md="8" class="pt-0">
                              </v-col> 
                              <v-col md="4" class="pt-0" align="right" justify="space-between">                                
                                <v-row justify="end" class="mr-1">                                    
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnAddNewDetail')"/>                                                                           
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnUnDeleteDetail')"/>
                                </v-row>                                                                                                        
                              </v-col>                                                                                        
                            </v-row>                                             
                        </v-col>
                      </v-row>              
                      <v-row align="center" justify="space-between" class="px-0 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="CW_SEL_CS60010_POP01_2"
                            upd_procedure="CW_UPD_CS60010_POP01_2"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @setDataSource="onAfterLoadGrid(1)"
                            :max_height="limitHeight"
                            @cellDblClick="onCellDbClick"
                            :filter_paras="[
                                  this.modelMaster.PK                                
                              ]"                   
                            :update_paras="[ 
                              'PK', 
                              'SEQ',
                              'OLD_RO_NO',
                              'OLD_RO_DATE', 
                              'CATEROGY',
                              'OLD_ITEM_CODE',
                              'OLD_ITEM_NAME',
                              'OLD_UOM',
                              'NEW_ITEM_CODE',
                              'NEW_ITEM_NAME',
                              'NEW_UOM',
                              'W_COUNT',
                              'P_COUNT',
                              'QTY',
                              'P_SIZE',
                              'LOT_NO',
                              'EXPIRE_DATE',
                              'MANUFACT_DATE',    
                              'OLD_TLG_RO_M_PK',
                              'OLD_TLG_RO_D_PK',
                              'OLD_TLG_IT_ITEM_PK',
                              'NEW_TLG_IT_ITEM_PK',
                              'TLG_RO_CHANGE_OWNER_M_PK'                     
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'OLD_RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                            {dataField: 'OLD_RO_DATE',caption: this.$t('ro_date'), allowEditing: false,  dataType:'date' },         
                            {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },  
                            {dataField: 'OLD_ITEM_CODE',caption: this.$t('old_item_code'), allowEditing: false },  
                            {dataField: 'OLD_ITEM_NAME',caption: this.$t('old_item_name'), allowEditing: false }, 
                             {dataField: 'OLD_UOM',caption: this.$t('old_unit'), allowEditing: false,                             
                            },
                            {dataField: 'NEW_ITEM_CODE',caption: this.$t('new_item_code'), allowEditing: false },  
                            {dataField: 'NEW_ITEM_NAME',caption: this.$t('new_item_name'), allowEditing: false },                              
                            {dataField: 'NEW_UOM',caption: this.$t('new_unit'), allowEditing: true,
                              lookup: { dataSource: this.dataList.lstUOM01, displayExpr:'NAME', valueExpr: 'CODE' } 
                            },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'P_SIZE',caption: this.$t('size'), allowEditing: true },                                              
                            {dataField: 'LOT_NO',caption: this.$t('serial_no_lot_no'), allowEditing: true },      
                            {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: true,     dataType:'date' },                                          
                            {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: true,     dataType:'date' },                                                                                                 
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                    </v-card>                      
                  </v-col>
                </v-row>
              </v-col>
            </v-row>   
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>           
          <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
          <alert-dialog ref="alertDialog"></alert-dialog>
          <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
          <free-item-dialog ref="refRoStocktemDialog"  @callBackData="callBackROStockItem" />
          <partner-item-dialog ref="refPartnerItemDialog"  @callBackData="callBackData" />
          <partner-confirm-dialog ref="refPartnerConfirmDialog"  @callBackData="callBackData" />
          <!-- <files-upload-dialog ref="refFilesUploadDialog" /> -->
  				<upload-files-dialog ref="refFilesUploadDialog" :obj="objSend" />
          <r-o-entry ref="refROEntry"  @callBackData="callBackROEntry" />
          <d-o-entry ref="refDOEntry"  @callBackData="callBackROEntry" />

  </v-container>
  
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import RoStocktemDialog from '@/pages/CS/60/CS60010_POP02';
import PartnerItemDialog from '@/pages/CS/60/CS60010_POP03';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import BaseButton from '@/components/control/BaseButton';
import NumberControl from '@/components/control/NumberControl.vue';
import PartnerConfirmDialog from '@/components/dialog/BusPartnerConfirmDialog';
// import FilesUploadDialog from  '@/pages/CS/60/CS60010_POP04';
import UploadFilesDialog from  '@/components/dialog/upload-files-dialog';
import ROEntry from '@/pages/CS/30/CS30010_POP01';
import DOEntry from "@/pages/CS/40/CS40010_POP00";


export default {
  layout: "default",
  middleware: "user",

  components: {
    'number-control': NumberControl,
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    'partner-dialog' : PartnerDialog,
    'free-item-dialog': RoStocktemDialog,
    'partner-item-dialog': PartnerItemDialog,
    'partner-confirm-dialog': PartnerConfirmDialog,    
    ROEntry,
    DOEntry,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    BaseButton,
    // FilesUploadDialog,
		UploadFilesDialog
  },
  data: () => ({
		objSend:{
			tableName: "TLG_RO_CHANGE_OWNER_M",
			selPro:"CW_SEL_CS60010_POP04_1",
			updPro1:"CW_UPD_CS60010_POP04_1",
			updPro2:"CW_UPD_CS60010_POP04_2"
		},
    dialogIsShow:false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstIncomeStatus01: [],
      lstUOM01: [],
      lstStorageType:[],

      lstPartnerType01:[],
      lstOrigin01:[],
      lstIncomeType01:[],
      lstSettleOption01:[],
     
    },
    isRefresh: "1",
    itemsCount: 0,
    modelMaster:{
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      CO_NO: "",
      CO_DATE: "",    
      NEW_DO_NO: "",
      NEW_DO_DATE: "",
      NEW_RO_NO: "",
      NEW_RO_DATE: "",        
      FROM_CUST_PK: "",   
      DO_PARTNER_NAME: "",
      TO_CUST_PK: "",
      RO_PARTNER_NAME: "",                                                        
      DO_CONSIG_PIC_PK: "",
      DO_CONSIG_PIC_NAME: "",
      RO_CONSIG_PIC_PK: "",
      RO_CONSIG_PIC_NAME: "",
      DO_CONTACT_NO: "",
      RO_CONTACT_NO: "",
      OUT_PLAN_DATE: "",
      IN_PLAN_DATE: "",
      DO_ADDRESS: "", 
      RO_ADDRESS: "",            
      OUT_STATUS: "",
      INCOME_STATUS: "",
      DESCRIPTION: "",
      DO_STORAGE_TYPE: "",
      SLIP_STATUS: "",
      STATUS: "",
      NEW_TLG_DO_M_PK: "",
      TLG_DO_M_HIS_PK: "",
      NEW_TLG_RO_M_PK: "",
      DO_REVISION: "",
      TLG_RO_M_HIS_PK: "",
      TLG_RO_M_HIS_PK: ""
    },

    objClick: "",    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
     
      // this.$refs.refROEntry.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
      // this.$refs.refROEntry.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
      // this.$refs.refROEntry.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
      // this.$refs.refROEntry.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01];
      // this.$refs.refROEntry.dataList.lstSettleOption01 =  [...this.dataList.lstSettleOption01]; 
  },


  watch: {
   dialogIsShow(val)
   {
     if (val)
     {
       this.isRefresh = 0;
       if (!this._hasValue(this.modelMaster.PK))
       {
         this.onAddNew_Master();
       }
       else
       {
         this.onUpdMaster("select");
       }
     }
     else
     {           
       this.modelMaster.PK = "";
       this.$refs.grdDetail.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 450;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

    callBackROEntry(obj) {        
      if (obj == 1)
          {
            this.isRefresh = 1;
            this.onUpdMaster("select");
          }       
      },
     
    onAddNew_Master() {     
      this.modelMaster.PK = "";
      //this.modelMaster.TCO_COMPANY_PK = "";
      //this.modelMaster.TCO_BUSPLACE_PK = "";
      this.modelMaster.CO_NO = "**** New C/O ****";
      this.modelMaster.CO_DATE = this._CurrentDate("-");
      this.modelMaster.NEW_DO_NO = "";
      this.modelMaster.NEW_DO_DATE = "";
      this.modelMaster.NEW_RO_NO = "";
      this.modelMaster.NEW_RO_DATE = "";
      this.modelMaster.FROM_CUST_PK = "";   
      this.modelMaster.DO_PARTNER_NAME = "";
      this.modelMaster.TO_CUST_PK = "";
      this.modelMaster.RO_PARTNER_NAME = "";
      this.modelMaster.DO_CONSIG_PIC_PK = "";
      this.modelMaster.DO_CONSIG_PIC_NAME = "";
      this.modelMaster.RO_CONSIG_PIC_PK = "";
      this.modelMaster.RO_CONSIG_PIC_NAME = "";
      this.modelMaster.DO_CONTACT_NO = "";
      this.modelMaster.RO_CONTACT_NO = "";
      this.modelMaster.OUT_PLAN_DATE = this._CurrentDate("-");
      this.modelMaster.IN_PLAN_DATE = this._CurrentDate("-");
      this.modelMaster.DO_ADDRESS = ""; 
      this.modelMaster.RO_ADDRESS = "";
      this.modelMaster.OUT_STATUS = "";
      this.modelMaster.INCOME_STATUS = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.DO_STORAGE_TYPE = this.dataList.lstStorageType[0]["CODE"] ;
      this.modelMaster.SLIP_STATUS = "";      
      this.modelMaster.STATUS = "0";
      try{
        this.$refs.grdDetail.Clear();                     
      }
      catch
      {

      }
      this.itemsCount = 0;
    },

    
    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS60010_POP01_1 ",
        updpro: "CW_UPD_CS60010_POP01_1 ",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "CO_NO",
          "CO_DATE",
          "NEW_DO_NO",
          "NEW_DO_DATE",
          "NEW_RO_NO",
          "NEW_RO_DATE",
          "FROM_CUST_PK",   
          "DO_PARTNER_NAME",
          "TO_CUST_PK",
          "RO_PARTNER_NAME",
          "DO_CONSIG_PIC_PK",
          "DO_CONSIG_PIC_NAME",
          "RO_CONSIG_PIC_PK",
          "RO_CONSIG_PIC_NAME",
          "DO_CONTACT_NO",
          "RO_CONTACT_NO",
          "OUT_PLAN_DATE",
          "IN_PLAN_DATE",
          "DO_ADDRESS", 
          "RO_ADDRESS",
          "OUT_STATUS",
          "INCOME_STATUS",
          "DESCRIPTION",
          "DO_STORAGE_TYPE",
          "SLIP_STATUS"         
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.isRefresh = 1;
          this.onAddNew_Master();          
        } else {
          this.modelMaster = { ...rows };
          if(p_action == 'update' || p_action == 'insert'){
            this.isRefresh = 1;
            for(let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++){
              if (!this._hasValue(this.$refs.grdDetail.getDataSource()[i].TLG_RO_CHANGE_OWNER_M_PK))
              {
                this.$refs.grdDetail.getDataSource()[i].TLG_RO_CHANGE_OWNER_M_PK = this.modelMaster.PK ;
              }   
            }
            this.onSaveGridDetail();
          }
          else if(p_action == "select")
          {           
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail(); 
          }
        }
      }
    },

    onAfterLoadGrid(id)
    {    
      this.itemsCount = this.$refs.grdDetail.getDataSource().length ;
    },

    /* ---------------------*/
    onSearchGridDetail()
     {
        this.$refs.grdDetail.loadData();           
     },
    /* ---------------------*/
    onSaveGridDetail() {       
      this.$refs.grdDetail.saveData()
    },
    /* ---------------------*/
    onDeleteGridDetail() {
       this.$refs.grdDetail.deleteRows()
    },
    onUnDeleteGridDetail() {
       this.$refs.grdDetail.unDeleteRows()
    },

    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = 'PARTNERITEM1'
        switch (_event.column.dataField) {
          case "NEW_ITEM_CODE":  
          case "NEW_ITEM_NAME":  
            this.$refs.refPartnerItemDialog.dataGrid1 = [];
            this.$refs.refPartnerItemDialog.dataGrid2 = [];
            this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TO_CUST_PK;  
            this.$refs.refPartnerItemDialog.FROM_ITEM_PK = _event.data.OLD_TLG_IT_ITEM_PK ;  
            this.$refs.refPartnerItemDialog.FROM_ITEM_CODE = _event.data.OLD_ITEM_CODE ;  
            this.$refs.refPartnerItemDialog.FROM_ITEM_NAME = _event.data.OLD_ITEM_NAME ;  
              this.$refs.refPartnerItemDialog.dialogIsShow = true;                             
            break;
       
        }                 
    },   

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelMaster.FROM_CUST_PK = "";
          this.modelMaster.DO_PARTNER_NAME = "";   
          this.modelMaster.DO_CONSIG_PIC_PK = "";
          this.modelMaster.DO_CONSIG_PIC_NAME = ""; 
          this.modelMaster.DO_ADDRESS = ""; 
        break;
        case 'CUSTOMER02':
          this.modelMaster.TO_CUST_PK = "";
          this.modelMaster.RO_PARTNER_NAME = "";   
          this.modelMaster.RO_CONSIG_PIC_PK = "";
          this.modelMaster.RO_CONSIG_PIC_NAME = ""; 
          this.modelMaster.RO_ADDRESS = ""; 
        break;
        case 'COSIGNOR_PIC1':
          this.modelMaster.DO_CONSIG_PIC_PK = "";
          this.modelMaster.DO_CONSIG_PIC_NAME = "";   
        break;
        case 'COSIGNOR_PIC2':
          this.modelMaster.RO_CONSIG_PIC_PK = "";
          this.modelMaster.RO_CONSIG_PIC_NAME = "";   
        break;
      }  
       
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelMaster.FROM_CUST_PK = item.PK;        
          this.modelMaster.DO_PARTNER_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;
          this.modelMaster.DO_CONSIG_PIC_PK = item.TCO_BUSPARTNER_CONFIRM_PK;
          this.modelMaster.DO_CONSIG_PIC_NAME = item.TCO_BUSPARTNER_CONFIRM_NAME;
          this.modelMaster.DO_ADDRESS = item.ADDR1;         
        }
        else if (this.objClick == 'CUSTOMER02')
        {
          this.modelMaster.TO_CUST_PK = item.PK;        
          this.modelMaster.RO_PARTNER_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;
          this.modelMaster.RO_CONSIG_PIC_PK = item.TCO_BUSPARTNER_CONFIRM_PK;
          this.modelMaster.RO_CONSIG_PIC_NAME = item.TCO_BUSPARTNER_CONFIRM_NAME;
          this.modelMaster.RO_ADDRESS = item.ADDR1;         
        }
        else if (this.objClick == 'COSIGNOR_PIC1')
        {
          this.modelMaster.DO_CONSIG_PIC_PK = item.PK;
          this.modelMaster.DO_CONSIG_PIC_NAME = item.CONFIRM_NAME;       
        }
        else if (this.objClick == 'COSIGNOR_PIC2')
        {
          this.modelMaster.RO_CONSIG_PIC_PK = item.PK;
          this.modelMaster.RO_CONSIG_PIC_NAME = item.CONFIRM_NAME;       
        }
        else if (this.objClick == 'PARTNERITEM1')
        {
          this.$refs.grdDetail.setCellValue("NEW_TLG_IT_ITEM_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("NEW_ITEM_CODE",item.ITEM_CODE,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("NEW_ITEM_NAME",item.ITEM_NAME,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("NEW_UOM",item.UOM,this.cellDblClickGrdDetail.data.PK);                              
        }
      }
    },

    
    callBackROStockItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1 ; 
          insertRow.OLD_RO_NO = item.RO_NO; 
          insertRow.OLD_RO_DATE = item.RO_DATE; 
          insertRow.CATEROGY = item.CATEROGY;                             
          insertRow.OLD_ITEM_CODE = item.ITEM_CODE;
          insertRow.OLD_ITEM_NAME = item.ITEM_NAME;                   
          insertRow.OLD_UOM = item.UOM;
          insertRow.NEW_ITEM_CODE = "";
          insertRow.NEW_ITEM_NAME = "";                   
          insertRow.NEW_UOM = "";
          insertRow.W_COUNT = item.W_COUNT;
          insertRow.P_COUNT = item.P_COUNT;
          insertRow.QTY =  item.QTY;
          insertRow.P_SIZE =  item.P_SIZE;
          insertRow.LOT_NO =  item.LOT_NO;
          insertRow.EXPIRE_DATE =  item.EXPIRE_DATE;
          insertRow.MANUFACT_DATE =  item.MANUFACT_DATE;
          insertRow.OLD_TLG_RO_M_PK =  item.TLG_RO_M_PK;
          insertRow.OLD_TLG_RO_D_PK =  item.TLG_RO_D_PK;
          insertRow.OLD_TLG_IT_ITEM_PK =  item.TLG_IT_ITEM_PK;
          insertRow.NEW_TLG_IT_ITEM_PK =  "";
          this.$refs.grdDetail.addRowStruct(insertRow); 
          
        });
      }
    },

    onClickLabel(obj){
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':                   
        case 'CUSTOMER02':          
          this.$refs.delitoDialog.dialogIsShow = true;
          break;  
        case 'COSIGNOR_PIC1':
          if (!this._hasValue(this.modelMaster.FROM_CUST_PK))
          {
            return;
          }
          this.$refs.refPartnerConfirmDialog.P_TCO_BUSPARTNER_PK  = this.modelMaster.FROM_CUST_PK ;
          this.$refs.refPartnerConfirmDialog.P_BUSPARTNER_NM  = this.modelMaster.DO_PARTNER_NAME;
          this.$refs.refPartnerConfirmDialog.dialogIsShow = true;
          break;  
        case 'COSIGNOR_PIC2':
          if (!this._hasValue(this.modelMaster.TO_CUST_PK))
          {
            return;
          }
          this.$refs.refPartnerConfirmDialog.P_TCO_BUSPARTNER_PK  = this.modelMaster.TO_CUST_PK ;
          this.$refs.refPartnerConfirmDialog.P_BUSPARTNER_NM  = this.modelMaster.RO_PARTNER_NAME;
          this.$refs.refPartnerConfirmDialog.dialogIsShow = true;
          break;   
        case 'ROEntry':
          if (!this._hasValue(this.modelMaster.NEW_RO_NO))
          {
            return;
          }          

            this.$refs.refROEntry.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
            this.$refs.refROEntry.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
            this.$refs.refROEntry.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
            this.$refs.refROEntry.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01];
            this.$refs.refROEntry.dataList.lstSettleOption01 =  [...this.dataList.lstSettleOption01]; 
      
           this.$refs.refROEntry.modelMaster.PK =  this.modelMaster.NEW_TLG_RO_M_PK ;
           this.$refs.refROEntry.modelMaster.TLG_RO_M_HIS_PK =  this.modelMaster.TLG_RO_M_HIS_PK ;
           this.$refs.refROEntry.dialogIsShow = true;         
          break; 
        case 'DOEntry':
          if (!this._hasValue(this.modelMaster.NEW_DO_NO))
          {
            return;
          }          

            // this.$refs.refDOEntry.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
            // this.$refs.refDOEntry.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
            // this.$refs.refDOEntry.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
            // this.$refs.refDOEntry.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01];
            // this.$refs.refDOEntry.dataList.lstSettleOption01 =  [...this.dataList.lstSettleOption01]; 
      
           this.$refs.refDOEntry.tlg_do_m_pk =  this.modelMaster.NEW_TLG_DO_M_PK ;
           this.$refs.refDOEntry.tlg_do_m_version =  this.modelMaster.DO_REVISION ;
           this.$refs.refDOEntry.tlg_do_m_his_pk =  this.modelMaster.TLG_DO_M_HIS_PK ;
           this.$refs.refDOEntry.DLG_NEW_UPDATE = true;         
       
          
      }
    },

    onClickButton(obj) {
      switch (obj) {       
        case "btnAddNewMaster":         
            this.onAddNew_Master();
          break; 
        case "btnSaveMaster":  
            this.objClick = "btnSaveMaster";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;    
        case "btnDeleteMaster":
            this.objClick = "btnDeleteMaster";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");            
          break;     
        case "btnAddNewDetail":         
           if (!this._hasValue(this.modelMaster.FROM_CUST_PK) || !this._hasValue(this.modelMaster.TCO_BUSPLACE_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.$refs.refRoStocktemDialog.dataList.lstStorageType = [...this.dataList.lstStorageType] ;
           this.$refs.refRoStocktemDialog.modelSearch.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK ;
           this.$refs.refRoStocktemDialog.modelSearch.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK  ;
           this.$refs.refRoStocktemDialog.modelSearch.P_TCO_BUSPARTNER_PK = this.modelMaster.FROM_CUST_PK ;
           this.$refs.refRoStocktemDialog.modelSearch.P_CONSIGNOR = this.modelMaster.DO_PARTNER_NAME ;
           this.$refs.refRoStocktemDialog.modelSearch.P_STORAGE_TYPE = this.modelMaster.DO_STORAGE_TYPE ;
           this.$refs.refRoStocktemDialog.dialogIsShow = true;
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save")
          );
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
          break;  
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break; 
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;
        case "btnAttach":
            if (!this._hasValue(this.modelMaster.PK))
            {
              return;
            }
            this.$refs.refFilesUploadDialog.dataGrid1 = [];          
            this.$refs.refFilesUploadDialog.P_MASTER_PK = this.modelMaster.PK;    
            this.$refs.refFilesUploadDialog.isApprove = (this.modelMaster.STATUS == 3) ;      
            this.$refs.refFilesUploadDialog.dialogIsShow = true;  
         break;   
        case "btnPrint":          
           if (!this._hasValue(this.modelMaster.PK))
            {
              return;
            }            
           this.onReport(this.modelMaster.PK);              
          break;          
        case "btnAgreeCF":    
          switch (this.objClick){
            case "btnSaveMaster":           
              let action = "";                                 
              if (!this._hasValue(this.modelMaster.PK)) {               
                  action = "insert";
              } else {
                  action = "update";
              }                                               
              this.onUpdMaster(action);
            break;       
            case "btnDeleteMaster":
              this.onUpdMaster("delete");
            break;  
            case "btnSaveDetail":
              this.$refs.grdDetail.saveData();          
            break;  
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
            break;  
            case "btnSubmit":
              this.onProcess("CONFIRM");
            break; 
            case "btnCancel":
              this.onProcess("CANCEL");
            break; 
          } 
          
          break;        
      }
    },

    onProcess(pos)
    {
      switch(pos)
        {
          case 'CONFIRM' :                                      
          case 'CANCEL' :             
                  this.onConfirm(pos);;              
            break;          
        }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelMaster.TCO_COMPANY_PK
          ]);
          break;         
      }
    },
    /*NOTE: */
    async onConfirm(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS60010_POP01_1",
        para: [action,this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success","Information",this.$t("success"));
        this.onUpdMaster("select");
      }
    },
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelMaster.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelMaster.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
    },

     async SYS_SEL_LIST_UOM(_param) {
      const dso = {
        type: "list",
        selpro: "lg_lst_uom",
        para: _param,
      };
      this.dataList.lstUOM01 = await this._dsoCall(dso, "select", false);     
    },
    /*NOTE: */

     async onReport(PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        let report_name_ext = "pdf";



        switch(report_no) { 
          case "01": {
            report_path = "report/CS/60/rpt_CS60010_01.xlsx"; 
            report_name = "rpt_CS60010_01." + report_name_ext; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelMaster.TCO_BUSPLACE_PK]  },//header
                  { range: "A5:K20", proc: "CW_RPT_CS60010_01_1", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 18, proc: "CW_RPT_CS60010_01_2", params: [...p_param], stringColumns: [ "OLD_ITEM_CODE","OLD_ITEM_NAME"], subStyle: { font : {   bold: true   } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },
  
  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
