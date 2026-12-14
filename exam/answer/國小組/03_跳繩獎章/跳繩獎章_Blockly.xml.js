window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">下數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">下數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="controls_if" id="blk_if5">
            <mutation elseif="2" else="1"></mutation>
            <value name="IF0">
              <block type="logic_compare" id="blk_cmp6">
                <field name="OP">LT</field>
                <value name="A">
                  <block type="variables_get" id="blk_get7">
                    <field name="VAR" id="var_1">下數</field>
                  </block>
                </value>
                <value name="B">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">60</field>
                  </block>
                </value>
              </block>
            </value>
            <statement name="DO0">
              <block type="javascript_data_output" id="blk_output9">
                <value name="TEXT">
                  <shadow type="text" id="shd10">
                    <field name="TEXT"></field>
                  </shadow>
                  <block type="text" id="blk_text11">
                    <field name="TEXT">加油章</field>
                  </block>
                </value>
              </block>
            </statement>
            <value name="IF1">
              <block type="logic_compare" id="blk_cmp12">
                <field name="OP">LT</field>
                <value name="A">
                  <block type="variables_get" id="blk_get13">
                    <field name="VAR" id="var_1">下數</field>
                  </block>
                </value>
                <value name="B">
                  <block type="math_number" id="blk_num14">
                    <field name="NUM">100</field>
                  </block>
                </value>
              </block>
            </value>
            <statement name="DO1">
              <block type="javascript_data_output" id="blk_output15">
                <value name="TEXT">
                  <shadow type="text" id="shd16">
                    <field name="TEXT"></field>
                  </shadow>
                  <block type="text" id="blk_text17">
                    <field name="TEXT">銅牌</field>
                  </block>
                </value>
              </block>
            </statement>
            <value name="IF2">
              <block type="logic_compare" id="blk_cmp18">
                <field name="OP">LT</field>
                <value name="A">
                  <block type="variables_get" id="blk_get19">
                    <field name="VAR" id="var_1">下數</field>
                  </block>
                </value>
                <value name="B">
                  <block type="math_number" id="blk_num20">
                    <field name="NUM">140</field>
                  </block>
                </value>
              </block>
            </value>
            <statement name="DO2">
              <block type="javascript_data_output" id="blk_output21">
                <value name="TEXT">
                  <shadow type="text" id="shd22">
                    <field name="TEXT"></field>
                  </shadow>
                  <block type="text" id="blk_text23">
                    <field name="TEXT">銀牌</field>
                  </block>
                </value>
              </block>
            </statement>
            <statement name="ELSE">
              <block type="javascript_data_output" id="blk_output24">
                <value name="TEXT">
                  <shadow type="text" id="shd25">
                    <field name="TEXT"></field>
                  </shadow>
                  <block type="text" id="blk_text26">
                    <field name="TEXT">金牌</field>
                  </block>
                </value>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
