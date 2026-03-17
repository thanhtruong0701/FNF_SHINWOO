<template>
<DefaultLayout
    ref="masterLayout"
    :title-detail="$t('')"
  >


    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col16Layout>
          <BaseInput v-model="fITEM" :label="$t('item')" />
        </Col16Layout>
        <Col16Layout>
            <BaseSelect :label="$t('cop')" v-model="fCop"
                        :lstData="lstCop" item-text="CODE_NM" item-value="CODE">
                      
            </BaseSelect>
        </Col16Layout>
        <Col16Layout>
            <BaseSelect :label="$t('machine_no')" v-model="fMachineNo"
                        :lstData="lstMachineNo" item-text="MACHINE_NO" item-value="PK">
                      
            </BaseSelect>
        </Col16Layout>
        <Col16Layout>
            <BaseSelect :label="$t('pos')" v-model="fPos"
                        :lstData="lstPos" item-text="POS" item-value="PK">
                      
            </BaseSelect>
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker :label="$t('date')" v-model="fDate" default/>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fData" :label="$t('data')" />
        </Col16Layout>
          <Col16Layout>
            <BaseSelect :label="$t('type')" v-model="fType"
                        :lstData="lstType" item-text="CODE_NM" item-value="CODE">
                      
            </BaseSelect>
        </Col16Layout>
        <Col16Layout>
            <BaseSelect :label="$t('value select')" v-model="fValueSelect"
                        :lstData="lstValueSelect" item-text="CODE_NM" item-value="CODE">
                      
            </BaseSelect>
        </Col16Layout>
         <v-spacer></v-spacer>
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="masterSearch"
        />
        
      </v-row>
    </template>

    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster1"
        :header="[
          { dataField: 'pk', caption: $t('pk'), allowEditing: false ,visible: false},
          { dataField: 'machine_id', caption: $t('machine_nm'), allowEditing: false ,allowMerge: true },
          { dataField: 'hh', caption: $t('hh'), allowEditing: false  },
          { dataField: 'etr1_temp', caption: $t('etr_1_temp'), allowEditing: false },
          { dataField: 'etr2_temp', caption: $t('etr_2_temp'), allowEditing: false },
          { dataField: 'etr3_temp', caption: $t('etr_3_temp'), allowEditing: false },
          { dataField: 'etr4_temp', caption: $t('etr_4_temp'), allowEditing: false },
          { dataField: 'etr5_temp', caption: $t('etr_5_temp'), allowEditing: false },
          { dataField: 'etr6_temp', caption: $t('etr_6_temp'), allowEditing: false },
          { dataField: 'etr_pressure', caption: $t('etr_pressure'), allowEditing: false },
          { dataField: 'gp_in_pressure', caption: $t('gp_in_pressure'), allowEditing: false },
          { dataField: 'gp_out_pressure', caption: $t('gp_out_pressure'), allowEditing: false },
          { dataField: 'sblock_temp', caption: $t('s_block_temp'), allowEditing: false },
          { dataField: 'hood1_temp', caption: $t('hood_1_temp'), allowEditing: false },
          { dataField: 'hood2_temp', caption: $t('hood_2_temp'), allowEditing: false },
          { dataField: 'hood3_temp', caption: $t('hood_3_temp'), allowEditing: false },
          { dataField: 'hood4_temp', caption: $t('hood_4_temp'), allowEditing: false },
          { dataField: 'hood5_temp', caption: $t('hood_5_temp'), allowEditing: false },
          { dataField: 'hood6_temp', caption: $t('hood_6_temp'), allowEditing: false },
          { dataField: 'qair1', caption: $t('q_air_1'), allowEditing: false },
          { dataField: 'qair2', caption: $t('q_air_2'), allowEditing: false },
          { dataField: 'qair3', caption: $t('q_air_3'), allowEditing: false },
          { dataField: 'qair4', caption: $t('q_air_4'), allowEditing: false },
          { dataField: 'qair5', caption: $t('q_air_5'), allowEditing: false },
          { dataField: 'qair6', caption: $t('q_air_6'), allowEditing: false },
          { dataField: 'qair_wind', caption: $t('wind_pressure'), allowEditing: false },
           
        ]"
        
        sel_procedure="POP_SEL_meyn080"
        :filter_paras="[
         
          fMachineNo,
          fDate,
          fPos,
            fITEM,
            fType,
          fValueSelect,
         
          fData,
           fCop,
          
        ]"
       
        :max_height="DataLayout.masterBodyHeight/2"
        @is_process="isProcessing = $event"

      />

      <DataGridView
        ref="grdMaster2"
        :header="[
          { dataField: 'pk', caption: $t('pk'), allowEditing: false ,visible: false},
          { dataField: 'machine_id', caption: $t('machine_nm'), allowEditing: false ,allowMerge: true },
           { dataField: 'hh', caption: $t('hh'), allowEditing: false  },
          { dataField: 'tr1_speed', caption: $t('tgr_1_speed'), allowEditing: false },
          { dataField: 'gr1_speed', caption: $t('gr_speed_1'), allowEditing: false },
          { dataField: 'gr2_speed', caption: $t('gr_speed_2'), allowEditing: false },
          { dataField: 'gr3_speed', caption: $t('gr_speed_3'), allowEditing: false },
          { dataField: 'gr4_speed', caption: $t('gr_speed_4'), allowEditing: false },
          { dataField: 'gr5_speed', caption: $t('gr_speed_5'), allowEditing: false },
          { dataField: 'wd_speed', caption: $t('wd_speed'), allowEditing: false },
          { dataField: 'wd_tension', caption: $t('wd_tension'), allowEditing: false },
          { dataField: 'gr1_temp', caption: $t('gr_temp_1'), allowEditing: false },
          { dataField: 'gr2_temp', caption: $t('gr_temp_2'), allowEditing: false },
          { dataField: 'gr3_temp', caption: $t('gr_temp_3'), allowEditing: false },
          { dataField: 'gr4_temp', caption: $t('gr_temp_4'), allowEditing: false },
          { dataField: 'gr5_temp', caption: $t('gr_temp_5'), allowEditing: false },
          { dataField: 'doff_time', caption: $t('doff_time'), allowEditing: false },
          { dataField: 'though_put', caption: $t('thought_put'), allowEditing: false },
          
           
        ]"
        
        sel_procedure="POP_SEL_meyn080_1"
        :filter_paras="[
          fMachineNo,
          fDate,
          fPos,
            fITEM,
            fType,
          fValueSelect,
         
          fData,
           fCop,
        ]"
       
        :max_height="DataLayout.masterBodyHeight/2"
        @is_process="isProcessing = $event"

      />
    </template>

</DefaultLayout>
      
</template>

<script>

import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";

export default {
    layout: "default",
    components: {
        DefaultLayout,
        Col16Layout,
        Col26Layout,
        Col36Layout,
    },
    data: () => ({
        fITEM: '',
        fCop: '',
        lstCop: [{'CODE': '4Cop', 'CODE_NM':'4Cop'},
                {'CODE': '6Cop', 'CODE_NM':'6Cop'}],
        fMachineNo: '',
        lstMachineNo: [{'PK': '1', 'MACHINE_NO':'#1'},
                        {'PK': '2', 'MACHINE_NO':'#2'},
                        {'PK': '3', 'MACHINE_NO':'#3'},
                        {'PK': '4', 'MACHINE_NO':'#4'},
                        {'PK': '5', 'MACHINE_NO':'#5'},
                        {'PK': '6', 'MACHINE_NO':'#6'},
                        {'PK': '7', 'MACHINE_NO':'#7'},
                        {'PK': '8', 'MACHINE_NO':'#8'},
                        {'PK': '9', 'MACHINE_NO':'#9'},
                        {'PK': '10', 'MACHINE_NO':'#10'},
                        {'PK': '11', 'MACHINE_NO':'#11'},
                        {'PK': '12', 'MACHINE_NO':'#12'},
                        {'PK': '13', 'MACHINE_NO':'#13'}],
        fPos: '',
         lstPos: [{'PK': '1', 'POS':'#1'},
                        {'PK': '2', 'POS':'#2'},
                        {'PK': '3', 'POS':'#3'},
                        {'PK': '4', 'POS':'#4'},
                        {'PK': '5', 'POS':'#5'},
                        {'PK': '6', 'POS':'#6'},
                        {'PK': '7', 'POS':'#7'},
                        {'PK': '8', 'POS':'#8'},
                        {'PK': '9', 'POS':'#9'},
                        {'PK': '10', 'POS':'#10'},
                        {'PK': '11', 'POS':'#11'},
                        {'PK': '12', 'POS':'#12'},
                        {'PK': '13', 'POS':'#13'}],
        fDate: '',
        fData :  '',
        fType: '',
        lstType: [{'CODE': '1', 'CODE_NM':'spinning'},
                {'CODE': '2', 'CODE_NM':'winding'},
                {'CODE': '3', 'CODE_NM':'spinning winding'}],
        fValueSelect: '', 
        lstValueSelect:  [{'CODE': 'Y', 'CODE_NM':'Setting Value'},
                            {'CODE': 'N', 'CODE_NM':'Actual Value'}],
    }),

    methods: {
        masterSearch(){
            this.$refs.grdMaster1.loadData()
            this.$refs.grdMaster2.loadData()
            },
    }
}
</script>

<style>

</style>