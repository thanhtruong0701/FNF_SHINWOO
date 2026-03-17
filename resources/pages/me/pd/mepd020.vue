<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters v-show="true">
      <v-col md="7" class="pa-1 py-0">
        <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="4" class="px-2 py-1">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('casting_line')" :lstData="dataList.lstLine" v-model="modelSearch.P_TLG_PB_LINE_PK" > </BaseSelect>
            </v-col>
            <v-col md="2" class="px-2 py-1">
              <BaseDatePicker :label="$t('wi_date_from')" v-model="modelSearch.P_WORK_DATE_FROM" default />
            </v-col>
            <v-col md="2" class="px-2 py-1">
              <BaseDatePicker :label="$t('wi_date_to')" v-model="modelSearch.P_WORK_DATE_TO" default />
            </v-col>
            
            <v-col md="2" class="px-2 py-1">
              <BaseSelect item-value="CODE" item-text="TEXT" :label="$t('work_shift')" :lstData="dataList.lstWorkShift" v-model="modelSearch.P_WORK_SHIFT" > </BaseSelect>
            </v-col>           
            <v-col md="2" class="px-2 py-1" align="right">
              <v-row justify="end" class="mr-1">
                <BaseButton
                  icon_type="search"
                  :btn_text="$t('search')"
                  :disabled="isProcessing"
                  @onclick="onSearch('grdDetail01')"
                />
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            
            <v-col md="4" class="px-2 py-1">
              <BaseInput :label="$t('wi_no')" v-model="modelSearch.P_WI_NO"/>
            </v-col>
            <v-col md="4" class="px-2 py-1">
              <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM_CODE"/>
            </v-col>
            <v-col md="2" class="px-2 py-1">
              <BaseInput :label="$t('mold')" v-model="modelSearch.P_MOLD_ID"/>
            </v-col>
            <v-col md="2" class="px-2 py-1">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('generated_yn')" :lstData="dataList.lstYesNo" v-model="modelSearch.P_GENERATED_YN" > </BaseSelect>
            </v-col>
            
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="12" class="py-1">
              <DataGridView
                column-resizing-mode="widget"
                ref="grdDetail01"
                sel_procedure="MES_SEL_MEPD020_V2_01_NOCACHE"
                upd_procedure=""
                select_mode="Single"
                :auto_load="false"
                :max_height="heightGrd01"
                @cellClick="onCellCickgrdDetail01"
                :filter_paras="[
                    modelSearch.P_TLG_PB_LINE_PK,
                    modelSearch.P_WI_NO,
                    modelSearch.P_WORK_DATE_FROM,
                    modelSearch.P_WORK_DATE_TO,
                    modelSearch.P_WORK_SHIFT,
                    modelSearch.P_ITEM_CODE,
                    modelSearch.P_MOLD_ID,
                    modelSearch.P_GENERATED_YN
                  ]"
                :update_paras="[]"
                :header="[
                   {dataField: 'PK',caption: 'PK', allowEditing: false, formatFloat:'0', visible: false }, 
                    {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false }, 
                    {dataField: 'WI_NO',caption: this.$t('wi_no') , allowEditing: false },
                    {dataField: 'WORK_DT',caption: this.$t('wi_date') , allowEditing: false, dataType: 'date' },
                    {dataField: 'WORK_SHIFT',caption: this.$t('work_shift'), allowEditing: false,  width: 60 },                                              
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, fixed: true },   
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false }, 
                    {dataField: 'MOLD_CODE',caption: this.$t('mold_code'), allowEditing: false, visible: false }, 
                    {dataField: 'CAVITY_COUNT',caption: this.$t('cavity'), allowEditing: false, formatFloat: 0, visible: false }, 
                    {dataField: 'WI_QTY',caption: this.$t('wi_qty'), allowEditing: false, formatFloat: 0 },
                    {dataField: 'BARCODE_QTY',caption: this.$t('barcode_qty'), allowEditing: false, formatFloat: 0, width: 80 },
                    {dataField: 'BALANCE_QTY',caption: this.$t('balance_qty'), allowEditing: false, formatFloat: 0,  width: 80 },
                ]"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col md="5" class="pa-1">
        <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="6" class="px-2 py-1">
              <BaseInput
                :label="$t('wi_no')"
                v-model="txtWI_No"
                readonly
              />
            </v-col>
            <v-col md="6" class="px-2 py-1">
              <BaseInput
                :label="$t('item')"
                v-model="txtItem"
                readonly
              />             
            </v-col>            
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="6" class="px-2 py-1">
              <v-text-field
              clearable
                    dense
                    hide-details
                :label="$t('worker')"
                v-model="txtWorker"
                @dblclick="onWorkerDblClick"
              />
            </v-col>
            <v-col md="3" class="px-2 py-1">
              <BaseInput
                :label="$t('printing_qty')"
                v-model="txtPrinting_Qty"
                number="0" 
              />
            </v-col>
            <v-col md="3" class="px-2 py-1">
              <BaseInput
                :label="$t('qty_per_box')"
                v-model="txtBox_Qty"
                number="0" 
              />             
            </v-col>
           
          </v-row>

          <v-row align="center" justify="space-between" no-gutters class="py-1">
                
            <v-col md="6" class="px-2 py-1">
             <BaseSelect item-value="PK" item-text="TEXT" :label="$t('mold_code')" :lstData="dataList.lstMold" v-model="txtMold" > </BaseSelect>     
            </v-col>
            <v-col md="3" class="px-2 py-1" align="right">
              <BaseSelect item-value="PK" item-text="TEXT" :label="$t('cavity')" :lstData="dataList.lstCavity" v-model="txtCavity" > </BaseSelect>
            </v-col>
            <v-col md="3" class="px-2 py-1" align="right">
              
            </v-col>
          </v-row>

          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="1" class="px-2 py-1">
              <BaseInput
                :label="$t('chk_box')"
                v-model="txtCheckBox"
                number="0" 
                readonly
              />
            </v-col>
            <v-col md="1" class="px-2 py-1">
              <BaseInput
                :label="$t('chk_qty')"
                v-model="txtCheckQty"
                number="0" 
                readonly
              />             
            </v-col>
            <v-col md="10" class="px-2 py-1" align="right">
              <v-row justify="end" class="mr-1">
                <BaseButton
                  icon_type="process"
                  :btn_text="$t('gen_all')"
                  :disabled="isProcessing"  
                  @onclick="onClickButton('btnGenerateAll')"                
                />        
                <BaseButton
                  icon_type="process"
                  :btn_text="$t('gen_one')"
                  :disabled="isProcessing"  
                  @onclick="onClickButton('btnGenerateOne')"                
                />        
                <BaseButton
                  icon_type="delete"
                  :btn_text="$t('cancel')"
                  :disabled="isProcessing"  
                  @onclick="onClickButton('btnDelete')"                
                />        
                <BaseButton
                  icon_type="view"
                  :btn_text="$t('preview')"
                  :disabled="isProcessing"
                  @onclick="onClickButton('btnPreview')"
                />     
                <BaseButton
                  icon_type="print"
                  :btn_text="$t('print')"
                  :disabled="isProcessing"
                  @onclick="onClickButton('btnPrint')"
                />      
                   <!-- <BaseButton
                      btn_type="icon"
                      icon_type="save"
                      :btn_text="$t('save')"
                      :disabled="false"
                      @onclick="onSaveDetail()"
                    />   
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing"
                          @onclick="onSetDetail" />      -->
              </v-row>
              
            </v-col>
          </v-row>

          <v-row align="center" justify="space-between" no-gutters class="py-1">
            <v-col md="12" class="py-1">
              <DataGridView
                column-resizing-mode="widget"
                ref="grdDetail02"
                sel_procedure="MES_SEL_MEPD020_V2_02_NOCACHE"
                upd_procedure="MES_UPD_MEPD020_V2_02"
                select_mode="Multiple"
                :auto_load="false"
                :max_height="heightGrd02"
                @onSelectionDataChanged="onSelectedChanged"  
                @setDataSource="onAfterLoadGrid('grdDetail02')"
                :filter_paras="[ this.txtWI_PLAN_PK, '']"
                :update_paras="[
                 'PK',
                 'THR_EMP_PK_03'
                ]"
                :header="[
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0', width: 40 }, 
                    {dataField: 'PK',caption: 'PK', allowEditing: false, formatFloat:'0', visible: false  }, 
                    {dataField: 'BARCODE_NO',caption: this.$t('box_no'), allowEditing: false }, 
                    {dataField: 'CAVITY_CODE',caption: this.$t('cavity') , allowEditing: false,  width: 40 },
                    {dataField: 'BARCODE_QTY',caption: this.$t('qty_per_box') , allowEditing: false, formatFloat: 0,  width: 50 },
                    {dataField: 'PRINTED_TIMES',caption: this.$t('printed_times'), allowEditing: false,  width: 50 },                                              
                    {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false},
                    {dataField: 'MOLD_CODE',caption: this.$t('mold_code'), allowEditing: false}, 
                    {dataField: 'CAVITY_COUNT',caption: this.$t('cavity'), allowEditing: false, formatFloat: 0,  width: 50 },                     
                    {dataField: 'EMP_NAME',caption: this.$t('worker'), allowEditing: false},        
                     {dataField: 'THR_EMP_PK_03',caption: this.$t('THR_EMP_PK_03'), allowEditing: false, visible: false },                 
                ]"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <confirm-dialog
      ref="confirmDialog"
      @onConfirm="onClickButton('btnAgreeCF')"
    ></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <v-sheet id="printHTML" ref="printHTML" class="d-none">
        
        <div >
           <table 
                  border="0"
                  cellspacing="0"
                  cellspadding="0"
                  style="height: 100%;width: 100%;margin-bottom:16px" v-for="(page, idx) in printPerPage" :key="idx"
                
                >
                  <tbody  >
              
          <tr no-gutters v-for="(items ,index) in page" :key="index" height="33%">
           
            <td colspan="5" v-for="(item ,index2) in items" :key="index2" style="position: relative;
    vertical-align: top;">
             
               <table
                  border="1"
                  cellspacing="0"
                  cellspadding="0"
                  style='table-layout:fixed; border: 0.5px solid black;border-collapse: collapse;'
                >
                  <tbody>
                    <colgroup>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:10%;'/>
                    <col span='1' style='width:5%;'/>
                    <col span='1' style='width:5%;'/>
                    <col span='1' style='width:10%;'/>
                    </colgroup>
                    <tr>
                          
                      <td colspan="9" :style="'font-size:11px;text-align: center;background: ' + item.BG_COLOR">{{shiftChanger(item.WORK_SHIFT)}}</td>
                      <!-- <td rowspan="4" colspan="8" style="font-size:11px;text-align: center">
                        <div style="width: 300px"></div>
                      </td> -->
                    </tr>
                    <tr>
                      <td colspan="3" :style="'font-size:11px;text-align: center;background: ' + item.BG_COLOR">Mã số sản phẩm</td>
                      <td colspan="6" :style="'font-size:11px;text-align: center;background: ' + item.BG_COLOR">Tên sản phẩm</td>
                    </tr>
                    <tr>
                      <td colspan="3" :style="'font-size:11px;text-align: center;background: ' + item.BG_COLOR"> <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.ITEM_CODE}}
                        </div>
                      </td>
                      <td colspan="6" :style="'font-size:11px;text-align: center;background: ' + item.BG_COLOR"> <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center; flex-wrap:wrap">
                          {{item.ITEM_NAME}}
                        </div></td>
                    </tr>
                    <tr>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          Số khuôn</div>
                        </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          Cavity</div>
                        </td>
                      <td colspan="2" style="font-size:11px;text-align: center"> <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          Rev</div></td>
                      <td colspan="3" style="font-size:11px;text-align: center"> <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          QR Code</div></td>
                    </tr>

                      <tr>
                      <td colspan="2" style="font-size:11px;text-align: center"><div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.MOLD_CODE}}
                        </div></td>
                      <td colspan="2" style="font-size:11px;text-align: center"><div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.CAVITY_CODE}}
                        </div></td>
                      <td colspan="2" style="font-size:11px;text-align: center"> <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.REVISION_NO}}
                        </div></td>
                      <td colspan="3" rowspan="3" style="font-size:11px;text-align: center">
                        <div >
                          <BaseQRCode  :height= "50" :width= "50" :value="item.BARCODE_NO" />
                        </div>
                        </td>
                    </tr>
                    
                    <tr>
                      <td colspan="3" style="font-size:11px;text-align: center">Nguyên liệu</td>
                      <td colspan="3" style="font-size:11px;text-align: center">Box No</td>
                    </tr>
                  
                    <tr>
                    
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.MAT_NAME}}
                        </div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">
                          {{item.BARCODE_NO}}
                        </div>
                      </td>
                      
                    </tr>
                    <tr>
                      <td colspan="2" style="font-size:11px;text-align: center">
      
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Công đoàn</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Kiểm tra QC</div>  
                      </td>
                      <td colspan="1"  style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Số Lượng </div>  
                      </td>
                      <td colspan="2"  style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Ngày Làm Việc</div>
                      </td>
                      <td colspan="3"  style="font-size:11px;text-align: center;">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Người Làm Việc</div>
                      </td>
       
                     
                    </tr>
                    <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Cast</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">{{item.BARCODE_QTY}}</div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">{{item.WORK_DT}}</div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">{{item.EMP_NAME}}</div>
                      </td>
                     
                    </tr>
                      <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Trim&nbsp;&nbsp;(&nbsp;&nbsp;)</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Shot</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Barr&nbsp;&nbsp;(&nbsp;&nbsp;)</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Debr</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Mach</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Leak&Pack</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                   <tr  height="23px">
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;">Trim 2</div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="1" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="2" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                      <td colspan="3" style="font-size:11px;text-align: center">
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; width: 100%; text-align: center;"></div>
                      </td>
                     
                    </tr>
                 
                 
                  </tbody>
                </table>
                
            </td>
           
          </tr>
             <tr no-gutters height="33%"> </tr>  
          </tbody>
       
        </table>
        </div>
    </v-sheet>
    <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>   
  </v-container>  
</template> 

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    EmployeeDialog
  },

  data: () => ({
    dataList: {
      lstLine: [],
      lstWorkShift: [],
      lstCavity: [],
      lstYesNo: [],  
      lstMold: []    
    },
    lstCompany: [],
  
    modelSearch:{
      P_TLG_PB_LINE_PK: '',
      P_WI_NO: '',
      P_WORK_DATE_FROM: '',
      P_WORK_DATE_TO: '',
      P_WORK_SHIFT: '',
      P_ITEM_CODE: '',
      P_MOLD_ID: '',
      P_GENERATED_YN: ''
      
    },
    txtMold: '',
    txtItemPK: '',
    txtMOLD_PK: '',
    txtWI_PLAN_PK: '',
    txtWI_No: '',
    txtItem: '',
    txtCavity: '',
    txtBox_Qty: 1,
    txtPrinting_Qty: 0,
    cboCompany: "",
    txtRefresh: 0,
    txtWorker:"",
    employeePK:"",
    printHTMLList: [],

    txtCheckBox: 0,
    txtCheckQty: 0,
  }),

  created() {
    /*TODO: */
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.getListCodes();
    this.dataList.lstYesNo = [{PK: '', TEXT: this.$t('all')}, {PK: 'Y', TEXT: this.$t('yes')}, {PK: 'N', TEXT: this.$t('no')}] ;
    this.modelSearch.P_WORK_DATE_FROM = this._plusdate(new Date(),"","d",-6);   
    
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrd01() {
      return this.windowHeight * 0.72;
    },
    heightGrd02() {
      return this.windowHeight * 0.63;
    },
    heightLeft() {
      return this.windowHeight * 0.85;
    },
    printPerPage() {
     
     let tmp = this._chunkArray(this.printHTMLList, 6);
      let itemPerRow = 2;
      
      let itemReturn = [];
      for( let i = 0; i < tmp.length; i++) {
        let itemsPerPage = tmp[i];
        let _itemPerPageTmp = [];
        for( let j = 0; j < itemsPerPage.length; j+=itemPerRow ) {
          let _itemPerRow = itemsPerPage.filter( (q, idx) => idx >= j && idx < j+ itemPerRow );
          _itemPerPageTmp.push(_itemPerRow);
        }
        itemReturn.push(_itemPerPageTmp);
      }
     
      return itemReturn;
    },
     
    printHTMLContent() {
      if(this.printPerPage.length){
        return this.$refs.printHTML.$el.innerHTML;
      }
      
    }
  },
  mounted(){
    this.txtWorker=this.user.USER_NAME
    this.employeePK=this.user.THR_ABEMP_PK
    //console.log(this.user)
  },
  watch: {
   // txtWorker(){this.txtWorker=this.user.EMP_ID}
   txtMold(val)
   {
    this.onGetCavityList();
   }
  },

  methods: {
    onSelectedChanged(e) {
        let chkQty = 0;
        for(let i in e)
        {
          chkQty += e[i].BARCODE_QTY;
        }
        this.txtCheckQty = chkQty;
        this.txtCheckBox = e.length;
    },

    shiftChanger(x) {
     if(x=="X"){
       return "BẢNG BIỂU SẢN PHẨM (Ca Ngày)"
     }else{
       return "BẢNG BIỂU SẢN PHẨM (Ca Đêm)"
     }
     },
    onSetDetail(){
     // console.log(this.txtWorker)
      this.$refs.grdDetail02.setCellSelected('EMP_NAME', this.txtWorker)
      this.$refs.grdDetail02.setCellSelected('THR_EMP_PK_03', this.employeePK)
    },
    onSaveDetail() {
        this.$refs.grdDetail02.saveData();
    },
    
     callBackMapEmp(objData) {        
     //console.log(objData)
      this.txtWorker=objData.FULL_NAME
      this.employeePK=objData.PK
    },  
  onWorkerDblClick(){
    this.$refs.refEmployeeDialog.dialogIsShow = true; 
   
          // this.$refs.refEmployeeDialog.multiSelectMode = true;    
  },

    onCellCickgrdDetail01(e) {
      this.txtWI_PLAN_PK = e.data.PK;
      this.txtWI_No = e.data.WI_NO;
      this.txtItem = e.data.ITEM_CODE;      
      this.txtPrinting_Qty = e.data.BALANCE_QTY;
      this.txtBox_Qty = e.data.QTY_PER_BOX;
      this.txtMOLD_PK = e.data.TLG_MA_MOLD_PK;
      this.txtItemPK = e.data.TLG_IT_ITEM_PK;
      //this.onGetCavityList();
      this.onGetMoldList();
      this.onSearch("grdDetail02");
    },

    onCellDblCickgrdEntry01(e) {
      this.onMSelect("grdEntry01");
    },
    onAfterLoadGrid(pos) {
      switch (pos) {
        case "grdDetail02":
          if (this.txtRefresh == 1) {
            this.txtRefresh = 0;
            this.$refs.grdDetail01.loadData();
          }
          break;
      }
    },
    //============================================
    onSearch(pos) {
      switch (pos) {
        case "grdDetail01":
          this.$refs.grdDetail01.loadData();
          break;
        case "grdDetail02":
          this.$refs.grdDetail02.loadData();
          break;
      }
    },
    //============================================
    onMSelect(obj) {
      let selectRows = 0;
      if (obj == "grdEntry01") {
        if (this._hasValue(this.txtUserPK)) {
          selectRows = this.$refs.grdEntry01.getSelectRowsData().length;
          if (selectRows == 0) {
            this.showNotification(
              "danger",
              this.$t("pls_choose_one_detail_first"),
              ""
            );
            return;
          }
          this.$refs.grdEntry01.getSelectRowsData().forEach((item) => {
            let insertRow = {};
            insertRow.PK = "";
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;

            insertRow.TCO_BUSPARTNER_PK = item.PK;
            insertRow.TES_USER_PK = this.txtUserPK;
            this.$refs.grdDetail02.addRowStruct(insertRow);
          });
          this.$refs.grdEntry01.deleteRows3();
        } else {
          this.showNotification("danger", this.$t("pls_select_user_first"), "");
        }
      }
    },
    //============================================

    onDelete(p_obj) {
      let selectRows = 0;
      if (p_obj == "grdDetail02") {
        selectRows = this.$refs.grdDetail02.getSelectRowsData().length;
        if (selectRows == 0) {
          return;
        }
        this.$refs.grdDetail02.getSelectRowsData().forEach((item) => {
          if (!this._hasValue(item.PK)) {
            let insertRow = {};
            insertRow.PK = item.TCO_BUSPARTNER_PK;
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;
            this.$refs.grdEntry01.addRowStruct(insertRow);
          }
        });
        this.$refs.grdDetail02.deleteRows();
      }
    },
    //==================================================
    onUnDelete(p_obj) {
      if (p_obj == "grdDetail02") {
        this.$refs.grdDetail02.unDeleteRows();
      }
    },
    //===============================================
    onSaveMap(p_obj) {
      if (p_obj == "grdDetail02") {
        this.txtRefresh = 1;
        this.$refs.grdDetail02.saveData();
      }
    },

    onClickButton(obj) {
      switch (obj) {  
        
        case "btnGenerateAll":
          this.objClick = "btnGenerateAll";
          if (!this._hasValue(this.txtWI_PLAN_PK))
          {
            this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_wi_to_generate");
            return;
          }
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_generate_all_label"));
          break;
        case "btnGenerateOne":
          this.objClick = "btnGenerateOne";
          if (!this._hasValue(this.txtWI_PLAN_PK))
          {
            this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_wi_to_generate");
            return;
          }
          if (!this._hasValue(this.txtCavity))
          {
            this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_cavity_to_generate");
            return;
          }
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_generate_label"));
          break;  
        case "btnDelete":
          this.objClick = "btnDelete";          
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_label"));
          break;
        case "btnPreview":
            this.onPreview();   
        break;       
        case "btnPrint":
          this.objClick = "btnPrint";
          if (this.$refs.grdDetail02.getSelectRowsData().length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_detail_to_print");
            return;
          }
          else
          {
            this.onPrint();   
            //this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_print_label"));
          }          
          break;
        
        case "btnAgreeCF":
          if (this.objClick == "btnPrint")
          {
            this.onPrint();          
          } 
          
          else if(this.objClick == "btnGenerateAll")   
            this.onGenerateAll('ALL');    
          else if(this.objClick == "btnGenerateOne")   
            this.onGenerateAll('ONE');  
          else if(this.objClick == "btnDelete")   
          {
            this.txtRefresh = 1;
            this.$refs.grdDetail02.deleteRows();
            this.$refs.grdDetail02.saveData();          
          }
            
          break;
      }
    },
    //============================================
    async onGenerateAll(genType) {
    //  console.log(this.employeePK)
      const dso = {
        type: 'process',
        updpro: 'MES_PRO_MEPD020_V2_01',
        para: [this.txtWI_PLAN_PK, this.txtPrinting_Qty, this.txtBox_Qty, this.txtMold, this.txtCavity, genType,this.employeePK],
      }
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.txtRefresh = 1;
        this.$refs.grdDetail02.loadData();          
      }
    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }
    },

    async onGetCavityList() {
      const dso1 = {
        type: "list",
        selpro: "GSF20_LG_SEL_CAVITY_BY_MOLD",
        para: [this.txtMold],
      };
      this.dataList.lstCavity = await this._dsoCall(dso1, "select", false);
      this.dataList.lstCavity.unshift({PK: '', TEXT: this.$t('all')});
    },

    async onGetMoldList() {
      const dso1 = {
        type: "list",
        selpro: "GSF20_LG_SEL_MOLD_BY_ITEM",
        para: [this.txtItemPK],
      };
      this.dataList.lstMold = await this._dsoCall(dso1, "select", false);
      this.txtMold = this.txtMOLD_PK;
      //this.onGetCavityList();
      //this.dataList.lstCavity.unshift({PK: '', TEXT: this.$t('all')});
    },

    async getListCodes() {
      console.log(this.user.EMP_ID)
      const dso1 = {
        type: "list",
        selpro: "GSF20_LG_SYS_SEL_WORKSHIFT",
      };
      this.dataList.lstWorkShift = await this._dsoCall(dso1, "select", false);
      this.dataList.lstWorkShift.unshift({CODE: '', TEXT: this.$t('all')});

      const dso2 = {
        type: "list",
        selpro: "GSF20_LG_SEL_LINE_BY_WP",
        para: ['53'],
      };
      this.dataList.lstLine = await this._dsoCall(dso2, "select", false);
      this.dataList.lstLine.unshift({PK: '', TEXT: this.$t('all')});
      // let lstCommoncode = await this._getCommonCode2(
      //   ["CODC0010"],
      //   this.user.TCO_COMPANY_PK
      // );
      // this.lstPartnerType = lstCommoncode[0];
      // this.lstPartnerType.unshift({ CODE: "", NAME: "All" });
      // this.onSearch("grdDetail01");
    },
    async onPreview() {
      
      let lstPK = "";
      let arrRowSelected =  this.$refs.grdDetail02.getSelectRowsData();
      for(let i = 0; i < arrRowSelected.length; i++){
        lstPK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
      }
     // alert(lstPK)
      //console.log(lstPK);      
			const dso1 = {
        type: "list",
        selpro: "MES_RPT_MEPD020_V2_02_NOCACHE",
				para: [lstPK]
      };
     //this.printHTMLList =[];
			const res = await this._dsoCall(dso1, "select", false);
      this.printHTMLList = res ? [...res] : [];
      this.printHTMLList.forEach(e => {
      
       e.WORK_DT=moment(e.WORK_DT).format("YYYY-MM-DD")
      });
      //console.log(this.printPerPage)
      await this._sleep(1000);
      this.$nextTick(()=>{
        //console.log(this.printHTMLContent);
        var a = window.open('', '', 'height=500, width=500');
        a.document.write('<html>');
        a.document.write('<body>');
        a.document.write(this.printHTMLContent);
        a.document.write('</body></html>');
        a.document.close();
       // a.print();
      })
    },

    async onPrint() {
      
      let lstPK = "";
      let arrRowSelected =  this.$refs.grdDetail02.getSelectRowsData();
      for(let i = 0; i < arrRowSelected.length; i++){
        lstPK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
      }
      //console.log(lstPK);      
			const dso1 = {
        type: "list",
        selpro: "MES_RPT_MEPD020_V2_02_NOCACHE",
				para: [lstPK]
      };
     // this.printHTMLList =[];
			const res = await this._dsoCall(dso1, "select", false);
      this.printHTMLList = res ? [...res] : [];
        this.printHTMLList.forEach(e => {
      
       e.WORK_DT=moment(e.WORK_DT).format("YYYY-MM-DD")
      });
      await this._sleep(1000);
     // console.log(this.printHTMLList)
      this.$nextTick(()=>{
       // console.log(this.printHTMLContent);
        var a = window.open('', '', 'height=500, width=500');
        a.document.write('<html>');
        a.document.write('<body>');
        a.document.write(this.printHTMLContent);
        a.document.write('</body></html>');
        a.document.close();
        
        a.print();
        a.window.close();
      })
    }
  }
};
</script>

<style scoped>
 .table {
  border: .3px solid red !important;
}
td {
  border: .3px solid red !important;
}
</style>